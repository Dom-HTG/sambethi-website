import { config } from "./env.mjs";

/**
 * Minimal Supabase PostgREST client built on the global fetch API.
 * Works on Node 18+ and on Cloudflare Workers without extra dependencies.
 */

function assertConfigured() {
  if (!config.databaseConfigured) {
    throw new Error(
      "Database is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (or SUPABASE_ANON_KEY) in .env.",
    );
  }
}

function buildUrl(path, params) {
  const url = new URL(`${config.supabaseUrl}/rest/v1/${path}`);
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value === undefined || value === null) continue;
      url.searchParams.set(key, value);
    }
  }
  return url.toString();
}

export async function rest(path, options = {}) {
  assertConfigured();
  const { method = "GET", params, body, prefer } = options;

  const headers = {
    apikey: config.supabaseKey,
    "Content-Type": "application/json",
  };
  // Legacy anon/service_role keys are JWTs and also need an Authorization header.
  // New publishable/secret keys (sb_...) go on `apikey` only.
  if (config.supabaseKey.startsWith("eyJ")) {
    headers.Authorization = `Bearer ${config.supabaseKey}`;
  }
  if (prefer) headers.Prefer = prefer;

  const response = await fetch(buildUrl(path, params), {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const text = await response.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (!response.ok) {
    const message =
      (data && typeof data === "object" && data.message) ||
      response.statusText ||
      `Request failed (${response.status})`;
    const error = new Error(message);
    error.status = response.status;
    error.code = data && typeof data === "object" ? data.code : undefined;
    throw error;
  }

  return data;
}
