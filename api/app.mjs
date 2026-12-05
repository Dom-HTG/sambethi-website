import crypto from "node:crypto";
import express from "express";
import {
  config,
  DEMO_USER,
  OAUTH_STATE_COOKIE,
  SESSION_COOKIE,
} from "./lib/env.mjs";
import {
  appendSetCookie,
  createToken,
  isSecureRequest,
  parseCookies,
  readSession,
  requireAuth,
  serializeCookie,
  setSessionCookie,
  clearSessionCookie,
  verifyToken,
} from "./lib/session.mjs";
import {
  STATUSES,
  createBooking,
  deleteBooking,
  getBooking,
  getStats,
  listBookings,
  updateBooking,
} from "./lib/store.mjs";
import { rateLimit } from "./lib/rate-limit.mjs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", true);
  app.use(express.json({ limit: "100kb" }));

  // ————— Health —————
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, time: new Date().toISOString() });
  });

  // ————— Auth: session & configuration —————
  app.get("/api/auth/session", (req, res) => {
    const session = readSession(req);
    res.json({
      user: session
        ? {
            sub: session.sub,
            email: session.email,
            name: session.name,
            picture: session.picture,
            demo: session.demo,
          }
        : null,
      googleConfigured: config.googleConfigured,
      demoAuthEnabled: config.demoAuthEnabled,
    });
  });

  // ————— Auth: begin Google OAuth —————
  app.get("/api/auth/google", (req, res) => {
    if (!config.googleConfigured) {
      res.redirect("/admin?auth=error&reason=google_not_configured");
      return;
    }
    const state = crypto.randomBytes(24).toString("base64url");
    appendSetCookie(
      res,
      serializeCookie(OAUTH_STATE_COOKIE, state, {
        maxAge: 1000 * 60 * 10,
        secure: isSecureRequest(req),
      }),
    );
    const params = new URLSearchParams({
      client_id: config.clientId,
      redirect_uri: config.redirectUri,
      response_type: "code",
      scope: "openid email profile",
      state,
      access_type: "online",
      prompt: "select_account",
      include_granted_scopes: "true",
    });
    res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`);
  });

  // ————— Auth: Google OAuth callback —————
  app.get("/api/auth/callback", async (req, res) => {
    const fail = (reason) =>
      res.redirect(`/admin?auth=error&reason=${encodeURIComponent(reason)}`);

    if (!config.googleConfigured) return fail("google_not_configured");

    const { code, state, error } = req.query;
    if (error) return fail(String(error));
    if (!code || typeof code !== "string") return fail("missing_code");

    const cookies = parseCookies(req);
    const expectedState = cookies[OAUTH_STATE_COOKIE];
    if (!state || !expectedState || state !== expectedState) {
      return fail("state_mismatch");
    }
    appendSetCookie(
      res,
      serializeCookie(OAUTH_STATE_COOKIE, "", {
        maxAge: 0,
        secure: isSecureRequest(req),
      }),
    );

    try {
      const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          code,
          client_id: config.clientId,
          client_secret: config.clientSecret,
          redirect_uri: config.redirectUri,
          grant_type: "authorization_code",
        }),
      });
      if (!tokenRes.ok) {
        console.error("[auth] token exchange failed:", await tokenRes.text());
        return fail("token_exchange_failed");
      }
      const tokens = await tokenRes.json();
      if (!tokens.access_token) return fail("missing_access_token");

      const profileRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
        headers: { Authorization: `Bearer ${tokens.access_token}` },
      });
      if (!profileRes.ok) return fail("profile_fetch_failed");
      const profile = await profileRes.json();

      const email = String(profile.email || "").toLowerCase();
      if (!email) return fail("missing_email");
      if (profile.email_verified === false) return fail("email_not_verified");

      if (
        config.allowedEmails.length > 0 &&
        !config.allowedEmails.includes(email)
      ) {
        return fail("not_authorized");
      }

      const user = {
        sub: String(profile.sub || email),
        email,
        name: profile.name || email,
        picture: profile.picture || "",
        demo: false,
      };
      setSessionCookie(res, user, req);
      res.redirect("/admin?auth=ok");
    } catch (error) {
      console.error("[auth] callback error:", error);
      fail("callback_failed");
    }
  });

  // ————— Auth: local demo sign-in (only when OAuth is unconfigured) —————
  app.post("/api/auth/dev-login", (req, res) => {
    if (!config.demoAuthEnabled) {
      res.status(403).json({ error: "Demo sign-in is not enabled." });
      return;
    }
    setSessionCookie(res, DEMO_USER, req);
    res.json({
      user: {
        sub: DEMO_USER.sub,
        email: DEMO_USER.email,
        name: DEMO_USER.name,
        picture: DEMO_USER.picture,
        demo: true,
      },
    });
  });

  // ————— Auth: sign out —————
  app.post("/api/auth/logout", (req, res) => {
    clearSessionCookie(res, req);
    res.json({ ok: true });
  });

  // ————— Public: create a booking request —————
  app.post(
    "/api/bookings",
    rateLimit({ windowMs: 60_000, max: 8 }),
    async (req, res, next) => {
      try {
        const body = req.body || {};
        // Honeypot: bots fill hidden fields, humans do not.
        if (typeof body.website === "string" && body.website.trim()) {
          res.status(201).json({ ok: true }); // silently accept and drop
          return;
        }

        const fields = {};
        if (!String(body.occasion || "").trim()) {
          fields.occasion = "Please choose the kind of occasion.";
        }
        if (!Array.isArray(body.services) || body.services.length === 0) {
          fields.services = "Select at least one discipline.";
        }
        if (!String(body.name || "").trim()) {
          fields.name = "Please tell us your name.";
        }
        if (!EMAIL_RE.test(String(body.email || "").trim())) {
          fields.email = "Please enter a valid email address.";
        }
        if (String(body.message || "").trim().length < 10) {
          fields.message = "A few more words help us reply properly.";
        }

        if (Object.keys(fields).length > 0) {
          res.status(400).json({
            error: "Please check the highlighted fields.",
            code: "VALIDATION_FAILED",
            fields,
          });
          return;
        }

        const booking = await createBooking(body);
        res.status(201).json({ ok: true, booking });
      } catch (error) {
        next(error);
      }
    },
  );

  // ————— Admin: stats —————
  app.get("/api/stats", requireAuth, async (_req, res, next) => {
    try {
      res.json(await getStats());
    } catch (error) {
      next(error);
    }
  });

  // ————— Admin: list bookings —————
  app.get("/api/bookings", requireAuth, async (req, res, next) => {
    try {
      const { status, q } = req.query;
      const items = await listBookings({
        status: typeof status === "string" ? status : undefined,
        q: typeof q === "string" ? q : undefined,
      });
      res.json({ bookings: items, total: items.length });
    } catch (error) {
      next(error);
    }
  });

  // ————— Admin: read one booking —————
  app.get("/api/bookings/:id", requireAuth, async (req, res, next) => {
    try {
      const booking = await getBooking(req.params.id);
      if (!booking) {
        res.status(404).json({ error: "Booking not found." });
        return;
      }
      res.json({ booking });
    } catch (error) {
      next(error);
    }
  });

  // ————— Admin: update a booking —————
  app.patch("/api/bookings/:id", requireAuth, async (req, res, next) => {
    try {
      const booking = await updateBooking(
        req.params.id,
        req.body || {},
        req.session.email,
      );
      if (!booking) {
        res.status(404).json({ error: "Booking not found." });
        return;
      }
      res.json({ booking });
    } catch (error) {
      next(error);
    }
  });

  // ————— Admin: delete a booking —————
  app.delete("/api/bookings/:id", requireAuth, async (req, res, next) => {
    try {
      const removed = await deleteBooking(req.params.id);
      if (!removed) {
        res.status(404).json({ error: "Booking not found." });
        return;
      }
      res.json({ ok: true });
    } catch (error) {
      next(error);
    }
  });

  // ————— Admin: status vocabulary —————
  app.get("/api/meta", requireAuth, (_req, res) => {
    res.json({ statuses: STATUSES });
  });

  // Anything else under /api is a JSON 404.
  app.use("/api", (_req, res) => {
    res.status(404).json({ error: "Not found." });
  });

  app.use((error, _req, res, _next) => {
    console.error("[api] Unhandled error:", error);
    res.status(500).json({ error: "Something went wrong. Please try again." });
  });

  return app;
}

export { SESSION_COOKIE, verifyToken, createToken };
