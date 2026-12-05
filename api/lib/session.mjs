import crypto from "node:crypto";
import { config, SESSION_COOKIE } from "./env.mjs";

/**
 * Stateless signed-cookie sessions. The cookie carries the user profile and an
 * expiry, signed with HMAC-SHA256 so it cannot be forged client-side.
 */
function secret() {
  if (config.sessionSecret) return config.sessionSecret;
  // Fall back to an ephemeral secret. Sessions will reset on restart; this only
  // happens when SESSION_SECRET has not been configured.
  if (!globalThis.__sambethiEphemeralSecret) {
    globalThis.__sambethiEphemeralSecret = crypto.randomBytes(32).toString("hex");
    console.warn(
      "[auth] SESSION_SECRET is not set — using an ephemeral secret. Sessions will reset on restart.",
    );
  }
  return globalThis.__sambethiEphemeralSecret;
}

function base64url(input) {
  return Buffer.from(input).toString("base64url");
}

function sign(value) {
  return crypto.createHmac("sha256", secret()).update(value).digest("base64url");
}

export function createToken(user) {
  const payload = {
    sub: user.sub,
    email: user.email,
    name: user.name,
    picture: user.picture || "",
    demo: Boolean(user.demo),
    exp: Date.now() + config.sessionTtlMs,
  };
  const body = base64url(JSON.stringify(payload));
  return `${body}.${sign(body)}`;
}

export function verifyToken(token) {
  if (typeof token !== "string" || !token.includes(".")) return null;
  const [body, signature] = token.split(".");
  if (!body || !signature) return null;
  const expected = sign(body);
  if (
    expected.length !== signature.length ||
    !crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature))
  ) {
    return null;
  }
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    if (!payload.exp || payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

export function parseCookies(req) {
  const header = req.headers?.cookie;
  if (!header) return {};
  const out = {};
  for (const part of header.split(";")) {
    const index = part.indexOf("=");
    if (index === -1) continue;
    const key = part.slice(0, index).trim();
    const value = part.slice(index + 1).trim();
    if (key) out[key] = decodeURIComponent(value);
  }
  return out;
}

/** True when the current request arrived over HTTPS (honours proxy headers). */
export function isSecureRequest(req) {
  if (!req) return false;
  if (req.secure) return true;
  const forwarded = String(req.headers?.["x-forwarded-proto"] || "")
    .split(",")[0]
    .trim();
  return forwarded === "https" || req.protocol === "https";
}

export function serializeCookie(name, value, options = {}) {
  const parts = [`${name}=${encodeURIComponent(value)}`];
  const {
    maxAge,
    httpOnly = true,
    secure = false,
    sameSite = "Lax",
    path = "/",
  } = options;
  parts.push(`Path=${path}`);
  if (httpOnly) parts.push("HttpOnly");
  if (secure) parts.push("Secure");
  parts.push(`SameSite=${sameSite}`);
  if (typeof maxAge === "number") parts.push(`Max-Age=${Math.floor(maxAge / 1000)}`);
  return parts.join("; ");
}

/** Append a Set-Cookie header without clobbering cookies already queued. */
export function appendSetCookie(res, cookie) {
  const existing = res.getHeader("Set-Cookie");
  if (!existing) {
    res.setHeader("Set-Cookie", cookie);
  } else if (Array.isArray(existing)) {
    res.setHeader("Set-Cookie", [...existing, cookie]);
  } else {
    res.setHeader("Set-Cookie", [String(existing), cookie]);
  }
}

export function setSessionCookie(res, user, req) {
  appendSetCookie(
    res,
    serializeCookie(SESSION_COOKIE, createToken(user), {
      maxAge: config.sessionTtlMs,
      secure: isSecureRequest(req),
    }),
  );
}

export function clearSessionCookie(res, req) {
  appendSetCookie(
    res,
    serializeCookie(SESSION_COOKIE, "", {
      maxAge: 0,
      secure: isSecureRequest(req),
    }),
  );
}

export function readSession(req) {
  const cookies = parseCookies(req);
  return verifyToken(cookies[SESSION_COOKIE]);
}

/** Express middleware: rejects unauthenticated API calls with 401 JSON. */
export function requireAuth(req, res, next) {
  const session = readSession(req);
  if (!session) {
    res.status(401).json({ error: "Not authenticated", code: "UNAUTHENTICATED" });
    return;
  }
  req.session = session;
  next();
}
