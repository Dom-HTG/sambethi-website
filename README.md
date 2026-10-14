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

- **Photography:** every image resolves through `src/content/images.ts` → `pic(seed, w, h)`.
  Replace the function body with your own asset URLs/paths keyed by seed and the whole site
  updates. Remote failures fall back to a branded placeholder so nothing looks broken.
- **Copy & data:** projects (`src/content/projects.ts`), services
  (`src/content/services.ts`), testimonials (`src/content/testimonials.ts`), and studio facts,
  nav and contact details (`src/content/site.ts`).
- **Showreel:** the homepage film section plays `public/sambethi-film.mp4` (autoplay, muted,
  looped, with a play/pause control that respects reduced motion). Swap the file to update it.

## Notes

- **Booking form:** a 3-step onboarding flow (`BookingForm`) with per-step validation and a
  client-side success state. Wire `onSubmit` in `src/components/BookingForm.tsx` (marked with a
  TODO) to your form backend once you have one.
- **SPA caveats:** per-route meta is set client-side. For crawler-visible SEO, deploy behind a
  prerender step or move to an SSR/SSG framework later. Static hosts need a history-API
  rewrite (all routes → `index.html`) for deep links.
