/**
 * Tiny in-memory fixed-window rate limiter, enough to stop casual spam on the
 * public booking endpoint. Resets on restart; replace with a shared store if
 * the app is ever run on more than one instance.
 */
const buckets = new Map();

export function rateLimit({ windowMs = 60_000, max = 10, key } = {}) {
  return (req, res, next) => {
    const identity = key ? key(req) : req.ip || "unknown";
    const now = Date.now();
    const entry = buckets.get(identity);

    if (!entry || entry.resetAt <= now) {
      buckets.set(identity, { count: 1, resetAt: now + windowMs });
      next();
      return;
    }

    entry.count += 1;
    if (entry.count > max) {
      const retryAfter = Math.ceil((entry.resetAt - now) / 1000);
      res.setHeader("Retry-After", String(retryAfter));
      res.status(429).json({
        error: "Too many requests. Please try again shortly.",
        code: "RATE_LIMITED",
      });
      return;
    }
    next();
  };
}
