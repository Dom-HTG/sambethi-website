/**
 * Central image registry — themed stock photography keyed by subject.
 *
 * Every photograph on the site resolves through `pic(seed, w, h)`. Seeds are
 * stable per subject — the same seed always returns the same image — and each
 * seed below is mapped to a themed stock photo (interiors, event settings,
 * venues and portraits). To ship your own photography later, repoint the seed
 * keys at local assets in one place:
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
  // ————— Studio & services —————
  "sambethi-hero": "1519225421980-715cb0215aed", // reception tablescape, styled
  "sambethi-founder": "1573496359142-b8d87734a5a2", // founder portrait
  "svc-planning": "1470337458703-46ad1756a187", // planning a dinner over drinks
  "svc-styling": "1523438885200-e635ba2c371e", // florist arranging stems
  "svc-interiors": "1586023492125-27b2c045efd7", // finished living room
  "svc-production": "1531482615713-2afd69097998", // crew at work on site

  // ————— 01 · Adéyẹmí × Okáfor — a two-day Lagos wedding —————
  "adeyemi-okafor-cover": "1519167758481-83f550bb49b3", // wedding reception room
  "adeyemi-okafor-1": "1519710164239-da123dc03ef4", // ceremony moment
  "adeyemi-okafor-2": "1465495976277-4387d4b0b4c6", // long-table dinner by candlelight
  "adeyemi-okafor-3": "1464366400600-7168b8af9bc3", // garden brunch table

  // ————— 02 · The Eko Residence — family home, finished —————
  "eko-residence-cover": "1600585154340-be6161a56a0c", // living room, finished
  "eko-residence-1": "1600210491369-e753d80a41f3", // hall & stair
  "eko-residence-2": "1556911220-bff31c812dba", // kitchen corner
  "eko-residence-3": "1600607687920-4e2a09cf159d", // house at dusk

  // ————— 03 · Ona Gallery — Summer Salon —————
  "ona-gallery-cover": "1584622650111-993a426fbf0a", // dinner beneath artwork
  "ona-gallery-1": "1514933651103-005eec06c04b", // single long table
  "ona-gallery-2": "1555396273-367ea4eb4db5", // lighting over the hall

  // ————— 04 · Ile Iyanu — 70th birthday soirée —————
  "ile-iyanu-cover": "1511795409834-ef04bbd61622", // garden party under lights
  "ile-iyanu-1": "1478146896981-b80fe463b330", // long table in the garden
  "ile-iyanu-2": "1529636798458-92182e662485", // guests, mid-celebration
  "ile-iyanu-3": "1514525253161-7a46d19cd819", // the dance floor at eleven

  // ————— 05 · Mosaic House Retreat — founders on the lagoon —————
  "mosaic-retreat-cover": "1497366754035-f200968a6e72", // morning session room
  "mosaic-retreat-1": "1517502884422-41eaead166d4", // the main deck, ready
  "mosaic-retreat-2": "1520854221256-17451cc331bf", // fireside evening

  // ————— 06 · Tolu & Chidera — coastal celebration at Ilashe —————
  "tolu-chidera-cover": "1507525428034-b723cf961d3e", // the shore, set for the day
  "tolu-chidera-1": "1519046904884-53103b34b206", // ceremony at low tide
  "tolu-chidera-2": "1414235077428-338989a2e8c0", // dinner as the light drops

  // ————— 07 · Kiln & Palm — showroom launch —————
  "kiln-palm-cover": "1555041469-a586c61ea9bc", // showroom staged
  "kiln-palm-1": "1493663284031-b7e3aefcae8e", // vignette — the lounge
  "kiln-palm-2": "1583847268964-b28dc8f51f92", // launch evening, second night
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
