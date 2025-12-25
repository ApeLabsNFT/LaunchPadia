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
      
      console.log("=== MAGIC LINK REQUEST ===");
      console.log("Email:", email);
      console.log("Timezone:", timezone);
      console.log("Request IP:", req.ip);
      console.log("User-Agent:", req.get('user-agent'));
      
      if (!email || typeof email !== 'string') {
        console.log("ERROR: Email is required or invalid type");
        return res.status(400).json({ error: "Email is required" });
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        console.log("ERROR: Invalid email format:", email);
        return res.status(400).json({ error: "Invalid email format" });
      }

      // Generate secure token
      const token = crypto.randomBytes(32).toString('hex');
      console.log("Token generated for:", email.toLowerCase());
      
      // Store token in database with timezone for billing currency detection
      await storage.createMagicToken(email.toLowerCase(), token, timezone);
      console.log("Token stored in database");
      
      // Determine base URL
      const protocol = req.protocol;
      const host = req.get('host');
      const baseUrl = `${protocol}://${host}`;
      console.log("Magic link base URL:", baseUrl);
      
      // Send magic link email
      await sendMagicLinkEmail(email.toLowerCase(), token, baseUrl);
      console.log("Magic link email sent successfully to:", email.toLowerCase());
      console.log("=== END MAGIC LINK REQUEST ===");
      
      res.json({ success: true, message: "Magic link sent to your email" });
    } catch (error: any) {
      console.error("=== MAGIC LINK ERROR ===");
      console.error("Error message:", error.message);
      console.error("Error stack:", error.stack);
      console.error("=== END MAGIC LINK ERROR ===");
      res.status(500).json({ error: "Failed to send magic link. Please try again." });
    }
  });

  // Verify magic link and create session
  app.get("/api/auth/verify", async (req, res) => {
    try {
      const { token } = req.query;
      
      console.log("=== MAGIC LINK VERIFICATION ===");
      console.log("Token present:", !!token);
      console.log("Request IP:", req.ip);
      
      if (!token || typeof token !== 'string') {
        console.log("ERROR: Invalid or missing token");
        return res.redirect("/login?error=invalid_token");
      }

      console.log("Looking up token in database...");
      
      // Verify token
      const magicToken = await storage.verifyMagicToken(token);
      
      if (!magicToken) {
        console.log("ERROR: Token not found or expired");
        return res.redirect("/login?error=expired_token");
      }

      console.log("Token valid!");
      console.log("Email from token:", magicToken.email);
      console.log("Timezone from token:", magicToken.timezone);
      
      // Mark token as used
      await storage.markTokenUsed(token);
      console.log("Token marked as used");
      
      // Get or create user
      console.log("Looking up user by email:", magicToken.email);
      let user = await storage.getUserByEmail(magicToken.email);
      
      // Determine billing currency based on timezone (India = INR, others = USD)
      const isIndia = magicToken.timezone === 'Asia/Kolkata' || magicToken.timezone === 'Asia/Calcutta';
      const billingCurrency = isIndia ? 'INR' : 'USD';
      console.log("Is India timezone:", isIndia);
      console.log("Billing currency to use:", billingCurrency);
      
      if (!user) {
        console.log("User not found, creating new user...");
        console.log("Creating user with email:", magicToken.email, "billing:", billingCurrency);
        user = await storage.createUserByEmail(magicToken.email, billingCurrency);
        console.log("New user created with ID:", user.id);
      } else {
        console.log("Existing user found with ID:", user.id);
        console.log("Current billing currency:", user.billingCurrency);
        if (user.billingCurrency === 'USD' && isIndia) {
          console.log("Updating billing currency to INR for Indian user");
          await storage.updateUserBillingCurrency(user.id, 'INR');
          user = { ...user, billingCurrency: 'INR' };
          console.log("Billing currency updated to INR");
        }
      }

      console.log("Final user state - ID:", user.id, "Email:", user.email, "Billing:", user.billingCurrency);

      // Create session
      req.session.userId = user.id;
      console.log("Session userId set to:", user.id);
      
      // Save session explicitly to ensure it's persisted
      req.session.save((saveErr) => {
        if (saveErr) {
          console.error("ERROR: Session save failed:", saveErr);
        } else {
          console.log("Session saved successfully");
        }
      });
      
      // Check if user has completed onboarding
      console.log("Checking brand profile for user:", user.id);
      const brandProfile = await storage.getBrandProfile(user.id);
      console.log("Brand profile found:", !!brandProfile);
      console.log("Onboarding complete:", brandProfile?.onboardingComplete);
      
      if (brandProfile && brandProfile.onboardingComplete) {
        console.log("Redirecting to dashboard");
        console.log("=== END MAGIC LINK VERIFICATION ===");
        res.redirect("/app/dashboard");
      } else {
        console.log("Redirecting to onboarding");
        console.log("=== END MAGIC LINK VERIFICATION ===");
        res.redirect("/onboarding");
      }
    } catch (error: any) {
      console.error("=== VERIFICATION ERROR ===");
      console.error("Error message:", error.message);
      console.error("Error stack:", error.stack);
      console.error("=== END VERIFICATION ERROR ===");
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
