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

## Admin dashboard

Bookings submitted from the site are stored by the API in `/api` and managed from a
private dashboard at **`/admin`**.

- **Sign-in:** Google OAuth (authorization-code flow). Restrict access with an email
  allowlist via `ADMIN_EMAILS`.
- **Dashboard:** live status counts, search, status filters, sorting, CSV export, and a
  detail drawer to change status, keep private notes and view the activity history.
- **Public form:** `BookingForm` posts to `POST /api/bookings`; the admin routes are
  protected by a signed, HttpOnly session cookie.

### Setup

1. Copy the example env file and fill it in:

   ```bash
   cp .env.example .env
   ```

2. Create a project at **https://supabase.com**, run `api/sql/schema.sql` in the SQL
   Editor, then set `SUPABASE_URL` and `SUPABASE_SECRET_KEY` in `.env` (Settings → API
   Keys). Keep the secret key server-side only.

3. In **Google Auth Platform → Clients**, create an **OAuth 2.0 Client ID** (type *Web
   application*) and add authorised redirect URIs:
   - `http://localhost:5173/api/auth/callback`
   - `https://your-domain.com/api/auth/callback`

4. Set `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `ADMIN_EMAILS` and a random
   `SESSION_SECRET` in `.env`.

5. Run `npm run dev` and open `/admin`.

Until Google credentials are configured, a **demo sign-in** is available on `/admin`
in local development so the dashboard can be exercised end to end. It is disabled
automatically in production.

### Running

- **Development:** `npm run dev` — Vite serves the site *and* mounts the Express API
  from `/api` on the same origin (no proxy needed).
- **Production:** `npm run build` then `npm start` — the standalone server in
  `api/server.mjs` serves `dist/` and the API, including SPA deep-link fallbacks.

### Deploying to Netlify

Netlify serves the built `dist/` statically; the Express API runs as a serverless
function (`netlify/functions/api.mjs`, wrapped with `serverless-http`). `netlify.toml`
rewrites `/api/*` to that function and falls back to `index.html` for SPA routes, so the
frontend keeps calling same-origin `/api`.

1. Set these in **Site configuration → Environment variables** (Production and Deploy
   previews):
   - `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `ADMIN_EMAILS`, `SESSION_SECRET`
   - `SUPABASE_URL`, `SUPABASE_SECRET_KEY`
   - `APP_URL=https://sambethi.com` — the **production** domain, never `localhost`
2. In **Google Auth Platform → Clients**, add the redirect URI:
   `https://sambethi.com/api/auth/callback`
3. Deploy. Netlify runs `npm run build` (Node 20) and bundles the function.

`APP_URL` must exactly match the domain you browse, or OAuth returns
`redirect_uri_mismatch`. `APP_URL` is a public domain, not a secret, so `netlify.toml`
adds `SECRETS_SCAN_OMIT_KEYS = "APP_URL"` to stop Netlify's secrets scan from flagging it.

### API

| Method | Route | Access | Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/bookings` | public | Create a booking request |
| `GET` | `/api/bookings` | admin | List/filter bookings (`?status=`, `?q=`) |
| `GET` | `/api/bookings/:id` | admin | Read one booking |
| `PATCH` | `/api/bookings/:id` | admin | Update status, notes or details |
| `DELETE` | `/api/bookings/:id` | admin | Delete a booking |
| `GET` | `/api/stats` | admin | Dashboard counts |
| `GET` | `/api/auth/google` | public | Start Google OAuth |
| `GET` | `/api/auth/callback` | public | OAuth callback, sets session |
| `GET` | `/api/auth/session` | public | Current user + auth config |
| `POST` | `/api/auth/logout` | public | Clear the session |

Bookings are stored in **Supabase (Postgres)** through its PostgREST API. Create the table
with `api/sql/schema.sql`; the store lives in `api/lib/store.mjs` and the fetch-based client
in `api/lib/supabase.mjs` (works on Node 18+ and Cloudflare Workers).

## Structure

```
src/
  components/   Chrome (nav/footer/layout) · UI primitives · Motion · Media
  content/      All copy + data lives here (see below)
  pages/        Home · Work · Project · Services · About · Contact
  pages/admin/  Login · dashboard · booking detail drawer
  lib/          Per-route meta · admin API client/types
  styles/       Tailwind import, tokens, base styles
api/
  app.mjs       Express app: auth, bookings CRUD, stats
  server.mjs    Standalone production server (serves dist/ + API)
  lib/          Env, signed sessions, Supabase store/client, rate limiting
  sql/          Postgres schema (run in the Supabase SQL editor)
```

## Replacing placeholders

- **Photography:** every image comes from `public/media/` — no stock or remote imagery. Reals
  are registered in `src/content/gallery.ts` (homepage "Recent frames" grid), plus the hero,
  About and Services pages. Project pages render `cover`/`gallery` only when you add a local file
  to that project in `src/content/projects.ts`; otherwise they show text only.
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
