import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

type MiddlewareHost = {
  use: (handler: (req: unknown, res: unknown, next: (err?: unknown) => void) => void) => void;
};

/**
 * Mounts the Express API (in /api) onto a Vite server so the site and the API
 * share one origin — no proxy, no CORS. Works for both `vite` (dev) and
 * `vite preview` (production build).
 */
async function mountApi(host: MiddlewareHost) {
  try {
    const { createApp } = await import("./api/app.mjs");
    const app = createApp();
    host.use((req, res, next) => {
      const url = (req as { url?: string }).url;
      if (url && url.startsWith("/api")) {
        app(req as never, res as never, next);
        return;
      }
      next();
    });
  } catch (error) {
    console.error("[sambethi-api] Could not start the API middleware:", error);
  }
}

function apiMiddleware(): Plugin {
  return {
    name: "sambethi-api",
    async configureServer(server) {
      await mountApi(server.middlewares as unknown as MiddlewareHost);
    },
    async configurePreviewServer(server) {
      await mountApi(server.middlewares as unknown as MiddlewareHost);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), apiMiddleware()],
});
