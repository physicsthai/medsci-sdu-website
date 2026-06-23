import { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import type { Express, Request, Response } from "express";
import * as db from "../db";
import { getSessionCookieOptions } from "./cookies";
import { ENV } from "./env";
import { sdk } from "./sdk";

function getQueryParam(req: Request, key: string): string | undefined {
  const value = req.query[key];
  return typeof value === "string" ? value : undefined;
}

/**
 * Standalone auth routes.
 *
 * The Manus OAuth callback has been replaced with a local login endpoint.
 * `GET /api/login` signs a session for the given (or default) user and
 * redirects home — a convenient one-click login for local/dev/demo use.
 * The richer email-based login is handled by the `auth.login` tRPC procedure.
 */
export function registerOAuthRoutes(app: Express) {
  app.get("/api/login", async (req: Request, res: Response) => {
    try {
      const email = getQueryParam(req, "email") || ENV.ownerOpenId || "demo@nutraforge.ai";
      const name = getQueryParam(req, "name") || ENV.ownerName || "NutraForge User";
      const openId = email;

      await db.upsertUser({
        openId,
        name,
        email,
        loginMethod: "local",
        lastSignedIn: new Date(),
      });

      const sessionToken = await sdk.createSessionToken(openId, {
        name,
        expiresInMs: ONE_YEAR_MS,
      });

      const cookieOptions = getSessionCookieOptions(req);
      res.cookie(COOKIE_NAME, sessionToken, { ...cookieOptions, maxAge: ONE_YEAR_MS });
      res.redirect(302, "/");
    } catch (error) {
      console.error("[Auth] Local login failed", error);
      res.status(500).json({ error: "Login failed" });
    }
  });
}
