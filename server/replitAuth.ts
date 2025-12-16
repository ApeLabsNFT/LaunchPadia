import * as client from "openid-client";
import { Strategy, type VerifyFunction } from "openid-client/passport";

import passport from "passport";
import session from "express-session";
import type { Express, RequestHandler } from "express";
import connectPg from "connect-pg-simple";
import MemoryStore from "memorystore";
import { storage } from "./storage";

let cachedConfig: Awaited<ReturnType<typeof client.discovery>> | null = null;
let configPromise: Promise<Awaited<ReturnType<typeof client.discovery>>> | null = null;

async function getOidcConfigWithRetry(retries = 3, delay = 1000): Promise<Awaited<ReturnType<typeof client.discovery>>> {
  if (cachedConfig) {
    return cachedConfig;
  }
  
  if (configPromise) {
    return configPromise;
  }

  configPromise = (async () => {
    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        const config = await client.discovery(
          new URL(process.env.ISSUER_URL ?? "https://replit.com/oidc"),
          process.env.REPL_ID!
        );
        cachedConfig = config;
        return config;
      } catch (error: any) {
        console.error(`OIDC discovery attempt ${attempt}/${retries} failed:`, error.message);
        if (attempt < retries) {
          await new Promise(resolve => setTimeout(resolve, delay * attempt));
        } else {
          configPromise = null;
          throw error;
        }
      }
    }
    throw new Error("OIDC discovery failed after all retries");
  })();

  return configPromise;
}

export function getSession() {
  const sessionTtl = 7 * 24 * 60 * 60 * 1000;
  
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

function updateUserSession(
  user: any,
  tokens: client.TokenEndpointResponse & client.TokenEndpointResponseHelpers
) {
  user.claims = tokens.claims();
  user.access_token = tokens.access_token;
  user.refresh_token = tokens.refresh_token;
  user.expires_at = user.claims?.exp;
}

async function upsertUser(claims: any) {
  await storage.upsertUser({
    id: claims["sub"],
    email: claims["email"],
    firstName: claims["first_name"],
    lastName: claims["last_name"],
    profileImageUrl: claims["profile_image_url"],
  });
}

export async function setupAuth(app: Express) {
  app.set("trust proxy", 1);
  app.use(getSession());
  app.use(passport.initialize());
  app.use(passport.session());

  passport.serializeUser((user: Express.User, cb) => cb(null, user));
  passport.deserializeUser((user: Express.User, cb) => cb(null, user));

  const registeredStrategies = new Set<string>();

  const ensureStrategy = async (domain: string) => {
    const strategyName = `replitauth:${domain}`;
    if (!registeredStrategies.has(strategyName)) {
      const config = await getOidcConfigWithRetry();
      const verify: VerifyFunction = async (
        tokens: client.TokenEndpointResponse & client.TokenEndpointResponseHelpers,
        verified: passport.AuthenticateCallback
      ) => {
        const user = {};
        updateUserSession(user, tokens);
        await upsertUser(tokens.claims());
        verified(null, user);
      };

      const strategy = new Strategy(
        {
          name: strategyName,
          config,
          scope: "openid email profile offline_access",
          callbackURL: `https://${domain}/api/callback`,
        },
        verify,
      );
      passport.use(strategy);
      registeredStrategies.add(strategyName);
    }
  };

  app.get("/api/login", async (req, res, next) => {
    try {
      await ensureStrategy(req.hostname);
      passport.authenticate(`replitauth:${req.hostname}`, {
        prompt: "login consent",
        scope: ["openid", "email", "profile", "offline_access"],
      })(req, res, next);
    } catch (error: any) {
      console.error("Login error:", error.message);
      res.status(503).json({ 
        message: "Authentication service temporarily unavailable. Please try again in a moment.",
        error: error.message 
      });
    }
  });

  app.get("/api/callback", async (req, res, next) => {
    try {
      await ensureStrategy(req.hostname);
      passport.authenticate(`replitauth:${req.hostname}`, {
        successReturnToOrRedirect: "/app/dashboard",
        failureRedirect: "/login",
      })(req, res, next);
    } catch (error: any) {
      console.error("Callback error:", error.message);
      res.redirect("/");
    }
  });

  app.get("/api/logout", async (req, res) => {
    try {
      const config = await getOidcConfigWithRetry();
      req.logout(() => {
        res.redirect(
          client.buildEndSessionUrl(config, {
            client_id: process.env.REPL_ID!,
            post_logout_redirect_uri: `${req.protocol}://${req.hostname}`,
          }).href
        );
      });
    } catch (error: any) {
      console.error("Logout error:", error.message);
      req.logout(() => {
        res.redirect("/");
      });
    }
  });
}

export const isAuthenticated: RequestHandler = async (req, res, next) => {
  const user = req.user as any;

  if (!req.isAuthenticated() || !user.expires_at) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const now = Math.floor(Date.now() / 1000);
  if (now <= user.expires_at) {
    return next();
  }

  const refreshToken = user.refresh_token;
  if (!refreshToken) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  try {
    const config = await getOidcConfigWithRetry();
    const tokenResponse = await client.refreshTokenGrant(config, refreshToken);
    updateUserSession(user, tokenResponse);
    return next();
  } catch (error) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }
};
