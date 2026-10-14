/**
 * Central image registry — themed stock photography keyed by subject.
 *
 * Every photograph on the site resolves through `pic(seed, w, h)`. Seeds are
 * stable per subject — the same seed always returns the same image — and each
 * seed below is mapped to a themed stock photo (events, celebrations, print
 * and venues). To ship your own photography later, repoint the seed keys at
 * local assets in one place:
 *
 *   const real = {
 *     "adeyemi-okafor-cover": "/src/assets/work/adeyemi-okafor/cover.jpg",
 *     ...
 *   };
 *   export function pic(seed: string, w: number, h: number) {
 *     return real[seed] ?? stockUrl(seed, w, h);
 *   }
 */

/** Unsplash photo ids, keyed by the site's stable seed names. */
const stock: Record<string, string> = {
  // ————— House & services —————
  "sambethi-hero": "1519225421980-715cb0215aed", // reception tablescape, decorated
  "sambethi-workshop": "1531482615713-2afd69097998", // crew at work on site
  "svc-planning": "1470337458703-46ad1756a187", // planning an event over drinks
  "svc-decoration": "1523438885200-e635ba2c371e", // florist arranging stems
  "svc-corporate": "1497366754035-f200968a6e72", // conference session room
  "svc-printing": "1555041469-a586c61ea9bc", // printed items staged

  // ————— 01 · Adéyẹmí × Okáfor — a two-day Lagos wedding —————
  "adeyemi-okafor-cover": "1519167758481-83f550bb49b3", // wedding reception room
  "adeyemi-okafor-1": "1519710164239-da123dc03ef4", // ceremony moment
  "adeyemi-okafor-2": "1465495976277-4387d4b0b4c6", // long-table dinner by candlelight
  "adeyemi-okafor-3": "1464366400600-7168b8af9bc3", // garden brunch table

  // ————— 02 · Ọlá & Túndé — traditional engagement —————
  "olamide-tunde-cover": "1511795409834-ef04bbd61622", // garden dressed for a ceremony
  "olamide-tunde-1": "1478146896981-b80fe463b330", // long table in the garden
  "olamide-tunde-2": "1529636798458-92182e662485", // guests, mid-celebration

  // ————— 03 · Bose at Seventy — a milestone birthday —————
  "bose-at-seventy-cover": "1514525253161-7a46d19cd819", // the dance floor under light
  "bose-at-seventy-1": "1584622650111-993a426fbf0a", // dressed dining room
  "bose-at-seventy-2": "1514933651103-005eec06c04b", // single long table
  "bose-at-seventy-3": "1520854221256-17451cc331bf", // fireside evening

  // ————— 04 · Aurora Group — end-of-year gala —————
  "aurora-year-end-cover": "1517502884422-41eaead166d4", // the main room, ready
  "aurora-year-end-1": "1583847268964-b28dc8f51f92", // stage and lighting
  "aurora-year-end-2": "1493663284031-b7e3aefcae8e", // lounge corner

  // ————— 05 · Lagos Founders' Summit — conference —————
  "lagos-founders-summit-cover": "1507525428034-b723cf961d3e", // set for the day
  "lagos-founders-summit-1": "1519046904884-53103b34b206", // delegates arriving
  "lagos-founders-summit-2": "1414235077428-338989a2e8c0", // session in progress

  // ————— 06 · Yewande's Baby Shower —————
  "yewande-baby-shower-cover": "1523438885200-e635ba2c371e", // soft floral styling
  "yewande-baby-shower-1": "1464366400600-7168b8af9bc3", // styled table
  "yewande-baby-shower-2": "1511795409834-ef04bbd61622", // garden under light

  // ————— 07 · A Celebration of Life —————
  "celebration-of-life-cover": "1586023492125-27b2c045efd7", // a quiet, dressed room
  "celebration-of-life-1": "1584622650111-993a426fbf0a", // floral dedication
  "celebration-of-life-2": "1519710164239-da123dc03ef4", // a moment of reflection
};

/** Themed stock photo, cropped to the requested dimensions. */
function stockUrl(id: string, w: number, h: number): string {
  return `https://images.unsplash.com/photo-${id}?q=80&auto=format&fit=crop&w=${w}&h=${h}`;
}

export function pic(seed: string, w = 1600, h = 1200): string {
  const id = stock[seed];
  if (!id) {
    return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`;
  }
  return stockUrl(id, w, h);
}

/** Branded local fallback if a remote image cannot load. */
export function fallbackMark(): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#e1d4bc"/><text x="50%" y="52%" font-family="Georgia,serif" font-size="64" fill="#8a6b41" text-anchor="middle">Sambethi</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
