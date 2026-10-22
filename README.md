# Sambethi

A premium marketing site for **Sambethi** (Sambeth and Sons Limited), a family event planning,
decoration and corporate printing house in Surulere, Lagos. Editorial, warm and minimal — built
as a single-page React app.

## Stack

- **Vite 7 + React 19 + TypeScript** (strict)
- **React Router 7** (`/`, `/work`, `/work/:slug`, `/services`, `/about`, `/contact`)
- **Tailwind CSS v4** (design tokens live in `src/styles/index.css`)
- Fonts: **Fraunces** (serif) + **Satoshi** (sans), loaded from CDNs with system fallbacks
- Motion: a small IntersectionObserver `Reveal` + CSS marquee — no animation libraries,
  `prefers-reduced-motion` respected everywhere

## Quick start

```bash
npm install
npm run dev        # local dev
npm run build      # typecheck + production build to dist/
npm run preview    # serve the production build
```

## Structure

```
src/
  components/   Chrome (nav/footer/layout) · UI primitives · Motion · Media
  content/      All copy + data lives here (see below)
  pages/        Home · Work · Project · Services · About · Contact
  lib/meta.ts   Per-route <title>/<meta> management
  styles/       Tailwind import, tokens, base styles
```

## Replacing placeholders

- **Photography:** real Sambethi photos live in `public/media/` and are registered in
  `src/content/gallery.ts` (homepage "Recent frames" grid), plus the hero, About and Services
  pages. The remaining stock fallbacks resolve through `src/content/images.ts` → `pic(seed, w, h)`.
- **Copy & data:** projects (`src/content/projects.ts`), services
  (`src/content/services.ts`), testimonials (`src/content/testimonials.ts`), and studio facts,
  nav and contact details (`src/content/site.ts`).
- **Video:** the homepage "In motion" section plays `public/media/build-feature.mp4` (landscape)
  plus three portrait clips (`reel-first-light.mp4`, `reel-draping.mp4`, `reel-3.mp4`). Captions
  and labels live in `src/content/videos.ts`. Muted autoplay runs only while a clip is on screen
  and is disabled under reduced motion.
- **Soundtrack:** `public/media/sambethi-ambience.mp3` is an original ambient loop synthesised
  in-house for Sambethi — no third-party samples or licensing. It plays only after the visitor
  turns it on, then loops across pages at low volume.

## Notes

- **Booking form:** a 3-step onboarding flow (`BookingForm`) with per-step validation and a
  client-side success state. Wire `onSubmit` in `src/components/BookingForm.tsx` (marked with a
  TODO) to your form backend once you have one.
- **SPA caveats:** per-route meta is set client-side. For crawler-visible SEO, deploy behind a
  prerender step or move to an SSR/SSG framework later. Static hosts need a history-API
  rewrite (all routes → `index.html`) for deep links.
