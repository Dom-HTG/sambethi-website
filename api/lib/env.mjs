import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");

/**
 * Minimal .env loader (no dependency). Reads the project root .env once and
 * only fills variables that are not already present in process.env, so real
 * environment configuration always wins over the file.
 */
function loadDotEnv() {
  const file = path.join(ROOT, ".env");
  let raw = "";
  try {
    raw = readFileSync(file, "utf8");
  } catch {
    return;
  }
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const match = /^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/.exec(trimmed);
    if (!match) continue;
    const [, key, rest] = match;
    if (process.env[key] !== undefined) continue;
    let value = rest.trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    process.env[key] = value;
  }
}

loadDotEnv();

const isProd = process.env.NODE_ENV === "production";

const appUrl = (
  process.env.APP_URL ||
  process.env.PUBLIC_APP_URL ||
  ""
).replace(/\/$/, "");

if (!appUrl) {
  console.warn("[env] APP_URL is not set — the OAuth redirect URI cannot be built.");
}

const clientId = process.env.GOOGLE_CLIENT_ID || "";
const clientSecret = process.env.GOOGLE_CLIENT_SECRET || "";

// Supabase (Postgres) — server-side only. The service role key bypasses RLS,
// so it must never be shipped to the browser.
const supabaseUrl = (process.env.SUPABASE_URL || "").replace(/\/$/, "");
const supabaseKey =
  process.env.SUPABASE_SECRET_KEY ||
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  process.env.SUPABASE_PUBLISHABLE_KEY ||
  "";

// `npm run dev` and `npm run preview` are local tools even though preview sets
// NODE_ENV=production. Used only to decide whether the demo sign-in is offered.
const localLifecycle = ["dev", "preview"].includes(
  process.env.npm_lifecycle_event || "",
);

const allowedEmails = (process.env.ADMIN_EMAILS || "")
  .split(",")
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

export const config = {
  root: ROOT,
  isProd,
  port: Number(process.env.PORT) || 8787,
  appUrl,
  clientId,
  clientSecret,
  redirectUri:
    process.env.GOOGLE_REDIRECT_URI || `${appUrl}/api/auth/callback`,
  allowedEmails,
  sessionSecret: process.env.SESSION_SECRET || "",
  supabaseUrl,
  supabaseKey,
  databaseConfigured: Boolean(supabaseUrl && supabaseKey),
  googleConfigured: Boolean(clientId && clientSecret),
  // A demo sign-in is only available locally, and only when Google OAuth has
  // not been configured. It lets the dashboard be exercised end to end before
  // real credentials are wired up. Never enabled in a real deployment.
  demoAuthEnabled:
    (localLifecycle || !isProd) &&
    !(clientId && clientSecret) &&
    process.env.DISABLE_DEMO_AUTH !== "true",
  sessionTtlMs: 1000 * 60 * 60 * 24 * 7,
};

export const OAUTH_STATE_COOKIE = "sambethi_oauth_state";
export const SESSION_COOKIE = "sambethi_session";
export const DEMO_USER = {
  sub: "demo-admin",
  email: "admin@sambethi.com",
  name: "Demo Admin",
  picture: "",
  demo: true,
};
