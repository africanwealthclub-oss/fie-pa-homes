# Fie Pa Homes — SAMPLE DEMO (v2 rebuild, 7 Dec 2026)

A fictional Accra real estate agency (property listings + book-a-viewing).
Built as a Next.js App Router demo for Nosyra Digital's preview pipeline.
**Not a real business.** All listings, agents, prices and phone numbers are
illustrative. Photos are real Pexels photos (verified HTTP 200, 7 Dec 2026).

> "Fie Pa" is Twi for "good home". The name was verified unused: no real Accra
> agency called "Fie Pa Homes" exists (exact-phrase web search, 7 Dec 2026).

## Links (after deploy)

- Public site: https://fie-pa-homes-dave-da3c.vercel.app/
- Admin: /admin — demo login shown on the page: `demo@fie-pa-homes.com` / `demo123`
- Customer (my homes): /customer — same demo login

## Design

- FigCraft design file: `design/fie-pa-homes-v2.figcraft` (Homepage, Listing Card
  component, Property Detail, Admin Dashboard; 16 design tokens). Screenshots in
  `design/exports-v2/`. The old `fie-pa-homes.figcraft` was rejected and is archived
  in `~/workspace/design-archive-2026-12-07/` — do not build on it.
- Tokens exported to `design/variables-tailwind-v2.css` and used as the Tailwind
  v4 `@theme` in `app/globals.css` — brand deep green `#0C3B2E`, gold `#C9A227`,
  Marcellus + Jost (Google Fonts via CSS @import only — never next/font/google).
- Design plan: `design/DESIGN_PLAN_V2.md`. Signature element: the search panel
  (Buy / Rent / Short Lease / Land tabs over a real photo) + book-a-viewing modal.

## Architecture (fullstack-architecture)

- **Entities**: `Listing` (12 seeded), `Agent` (4), `Booking` (viewing requests),
  saved homes + property alerts. Types in `lib/data.ts` (byte-identical to the
  original seed — titles, areas, prices, agents unchanged); booking store in
  `lib/bookings.ts`; saved/alerts in `lib/saved.ts`.
- **No backend in this demo.** Bookings, saved homes and alerts persist in the
  browser's localStorage, so the public site and `/admin` share the same store on
  the same device. Money is stored as integer GH₵ (whole cedis), never floats.
- **Booking state machine**: `Pending → Confirmed` (admin confirms from the
  dashboard). References are human-readable (`FP-2481`).
- **Routes**: `/` (home, 10 sections), `/listings` (filters + sort + map view),
  `/listings/<slug>` (gallery, facts, amenities, map, agent card, mortgage calc,
  similar), `/agents`, `/advice` (3 guides), `/valuation` (valuation + mortgage
  calculator + list-your-property), `/admin`, `/customer`. Old `/property/<id>`
  redirects to `/listings/<id>`.
- **Honest numbers only**: stats band, admin KPIs and charts are computed from
  `lib/data.ts` and the live localStorage bookings — no invented stats.

## Security note (auth-rbac-security)

The `/admin` and `/customer` demo logins are **client-side demo gates only** —
they are not real authentication and must never guard real data. There are no
secrets in the frontend, no `dangerouslySetInnerHTML` except the static JSON-LD
schema block, and security headers (nosniff, referrer-policy, frame-ancestors
DENY) are set in `next.config.ts`.

## Run locally

```bash
npm install
npm run build
npm start   # http://localhost:3000
```

## Deploy

See `DEPLOY.md`.
