import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { config } from "./lib/env.mjs";
import { createApp } from "./app.mjs";

/**
 * Standalone server for production (or running the API separately).
 * Serves the built SPA from /dist and mounts the API on /api.
 *
 *   npm run build && npm start
 */
const app = createApp();
const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "dist");

app.use(
  express.static(dist, {
    index: false,
    maxAge: config.isProd ? "1h" : 0,
  }),
);

app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api/")) return next();
  res.sendFile(path.join(dist, "index.html"), (error) => {
    if (error) next(error);
  });
});

app.listen(config.port, () => {
  console.log(`\n  Sambethi admin server`);
  console.log(`  → http://localhost:${config.port}`);
  console.log(`  → Google OAuth: ${config.googleConfigured ? "configured" : "not configured"}`);
  console.log(
    `  → Demo sign-in: ${config.demoAuthEnabled ? "enabled (local)" : "disabled"}\n`,
  );
});
