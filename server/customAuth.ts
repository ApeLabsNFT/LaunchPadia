// Custom LaunchPadia authentication with magic links
import session from "express-session";
import type { Express, RequestHandler } from "express";
import connectPg from "connect-pg-simple";
import MemoryStore from "memorystore";
import crypto from "crypto";
import { storage } from "./storage";
import { sendMagicLinkEmail } from "./email";

export function getSession() {
  const sessionTtl = 7 * 24 * 60 * 60 * 1000; // 7 days
  
  let sessionStore: session.Store;
  
  if (!process.env.DATABASE_URL) {
    console.warn("DATABASE_URL not set, using MemoryStore for sessions");
    const MemStore = MemoryStore(session);
    sessionStore = new MemStore({
      checkPeriod: 86400000,
    });
  } else {
    try {
      const pgStore = connectPg(session);
      sessionStore = new pgStore({
        conString: process.env.DATABASE_URL,
        createTableIfMissing: true,
        ttl: sessionTtl,
        tableName: "sessions",
        pruneSessionInterval: false,
        errorLog: (err: Error) => {
          console.error("Session store error (non-fatal):", err.message);
        },
      });
      console.log("Using PostgreSQL session store");
    } catch (err: any) {
      console.error("Failed to initialize PostgreSQL session store:", err.message);
      console.warn("Falling back to MemoryStore for sessions");
      const MemStore = MemoryStore(session);
      sessionStore = new MemStore({
        checkPeriod: 86400000,
      });
    }
  }
  
  return session({
    secret: process.env.SESSION_SECRET || "launchpadia-fallback-secret-change-me",
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: sessionTtl,
    },
  });
}

// Extend express-session types
declare module 'express-session' {
  interface SessionData {
    userId: string;
  }
}

export async function setupCustomAuth(app: Express) {
  app.set("trust proxy", 1);
  app.use(getSession());

  // Send magic link
  app.post("/api/auth/magic-link", async (req, res) => {
    try {
      const { email, timezone } = req.body;
      
      if (!email || typeof email !== 'string') {
        return res.status(400).json({ error: "Email is required" });
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ error: "Invalid email format" });
      }

      // Generate secure token
      const token = crypto.randomBytes(32).toString('hex');
      
      // Store token in database with timezone for billing currency detection
      await storage.createMagicToken(email.toLowerCase(), token, timezone);
      
      // Determine base URL
      const protocol = req.protocol;
      const host = req.get('host');
      const baseUrl = `${protocol}://${host}`;
      
      // Send magic link email
      await sendMagicLinkEmail(email.toLowerCase(), token, baseUrl);
      
      res.json({ success: true, message: "Magic link sent to your email" });
    } catch (error: any) {
      console.error("Magic link error:", error);
      res.status(500).json({ error: "Failed to send magic link. Please try again." });
    }
  });

  // Verify magic link and create session
  app.get("/api/auth/verify", async (req, res) => {
    try {
      const { token } = req.query;
      
      if (!token || typeof token !== 'string') {
        console.log("Verify: Invalid or missing token");
        return res.redirect("/login?error=invalid_token");
      }

      console.log("Verify: Looking up token...");
      
      // Verify token
      const magicToken = await storage.verifyMagicToken(token);
      
      if (!magicToken) {
        console.log("Verify: Token not found or expired");
        return res.redirect("/login?error=expired_token");
      }

      console.log("Verify: Token valid for email:", magicToken.email);
      
      // Mark token as used
      await storage.markTokenUsed(token);
      
      // Get or create user
      let user = await storage.getUserByEmail(magicToken.email);
      
      // Determine billing currency based on timezone (India = INR, others = USD)
      const isIndia = magicToken.timezone === 'Asia/Kolkata' || magicToken.timezone === 'Asia/Calcutta';
      const billingCurrency = isIndia ? 'INR' : 'USD';
      
      if (!user) {
        console.log("Verify: Creating new user for:", magicToken.email);
        user = await storage.createUserByEmail(magicToken.email, billingCurrency);
      } else if (user.billingCurrency === 'USD' && isIndia) {
        // Update existing user's billing currency if they're from India but still have USD default
        console.log("Verify: Updating billing currency to INR for:", magicToken.email);
        await storage.updateUserBillingCurrency(user.id, 'INR');
        user = { ...user, billingCurrency: 'INR' };
      }

      console.log("Verify: User found/created, id:", user.id);

      // Create session
      req.session.userId = user.id;
      
      // Save session explicitly to ensure it's persisted
      req.session.save((saveErr) => {
        if (saveErr) {
          console.error("Session save error:", saveErr);
        }
      });
      
      // Check if user has completed onboarding
      const brandProfile = await storage.getBrandProfile(user.id);
      
      if (brandProfile && brandProfile.onboardingComplete) {
        console.log("Verify: Redirecting to dashboard");
        res.redirect("/app/dashboard");
      } else {
        console.log("Verify: Redirecting to onboarding");
        res.redirect("/onboarding");
      }
    } catch (error: any) {
      console.error("Token verification error:", error.message, error.stack);
      res.redirect("/login?error=verification_failed");
    }
  });

  // Logout
  app.get("/api/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        console.error("Logout error:", err);
      }
      res.redirect("/");
    });
  });

  // Get current user
  app.get("/api/auth/user", async (req, res) => {
    try {
      const userId = req.session.userId;
      
      if (!userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }
      
      const user = await storage.getUser(userId);
      
      if (!user) {
        req.session.destroy(() => {});
        return res.status(401).json({ message: "User not found" });
      }
      
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });
}

// Middleware to check if user is authenticated
export const isAuthenticated: RequestHandler = async (req, res, next) => {
  const userId = req.session.userId;
  
  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  
  const user = await storage.getUser(userId);
  
  if (!user) {
    req.session.destroy(() => {});
    return res.status(401).json({ message: "Unauthorized" });
  }
  
  // Attach user to request for downstream use
  (req as any).user = user;
  
  next();
};
