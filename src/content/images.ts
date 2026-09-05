/**
 * Central image registry.
 *
 * Every photograph on the site resolves through `pic(seed, w, h)`, so shipping
 * real photography is a one-file change: point the seed keys at your own assets.
 *
 * Example:
 *   const real = {
 *     "adeyemi-okafor-cover": "/src/assets/work/adeyemi-okafor/cover.jpg",
 *     ...
 *   };
 *   export function pic(seed: string, w: number, h: number) {
 *     return real[seed] ?? placeholder(seed, w, h);
 *   }
 *
 * Seeds are stable per subject — the same seed always returns the same image.
 */
export function pic(seed: string, w = 1600, h = 1200): string {
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`;
}

/** Branded local fallback if a remote image cannot load. */
export function fallbackMark(): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#e1d4bc"/><text x="50%" y="52%" font-family="Georgia,serif" font-size="64" fill="#8a6b41" text-anchor="middle">Sambethi</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
