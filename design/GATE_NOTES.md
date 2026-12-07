# Gate Notes — Fie Pa Homes v2 (7 Dec 2026)

Run by the rebuild worker (no live browser available). Evidence is the production build,
the local production server on port 3100, and the FigCraft v2 exports.

## web-design-reviewer gate — PASS (with live-check items owed)

- FigCraft v2 exports viewed before code: Homepage, Listing Card, Property Detail,
  Admin Dashboard — real Pexels photos in every slot, no clipped text after fixes
  (40px font-size bug, white-frame bug, card/agent-section heights all fixed and re-verified).
- Built homepage has all 10 plan sections in order: top bar + header, search hero,
  popular areas (with counts), featured listings with working tabs, property-type tiles
  with real photos, honest stats band, featured agents, services, guides with photos,
  alerts + app badges, deep footer.
- One `<h1>` per route, verified in served HTML: `/` 1, `/listings` 1 (moved into the
  server page so it prerenders — `useSearchParams` stays behind Suspense per the
  Next.js 16 docs), `/listings/east-legon-villa` 1, `/admin` 1, `/customer` 1,
  `/agents` 1, `/advice` 1, `/valuation` 1.
- Fonts: built CSS contains Marcellus (2) and Jost (2), zero Playfair Display,
  zero Inter; Google Fonts `@import` is the first line of the built CSS.
- No forbidden content in the repo (grep): no Playfair, no REAC, no lorem, no Nosyra,
  no dollar prices, no `next/font`, no old `/property/` links (old route 307-redirects
  to `/listings/<id>`).
- `lib/data.ts` sha256 unchanged: `eba7ca0c13f359bade071863d6f14181624ef731f3c7b97fe1919aaee4a3536a`.
- Build: `npm run build` — Next.js 16.5.0, 22 static pages, 0 errors. Local prod
  server: `/`, `/listings`, `/listings/east-legon-villa`, `/listings/osu-cottage`,
  `/admin`, `/customer`, `/agents`, `/advice`, `/valuation`, `/sitemap.xml`,
  `/robots.txt` all 200; `/property/east-legon-villa` 307 → `/listings/east-legon-villa`.
- Design trade-off noted: the listings-page H1 is now static ("Find your home in
  Accra") — the old dynamic H1 by status (sale/rent/short stay) was dropped so the
  H1 prerenders; the active status still shows in the filter controls.
- One build failure fixed during the gate (debugging-and-error-recovery): Tailwind v4
  auto-content-detection scanned `design/homepage-code-tailwind.txt` (FigCraft code
  export) and failed on `url(image.png)`; the file was moved out of the project to
  `~/workspace/user/files/Fie_Pa_Homepage_Code_Tailwind.txt` and the build went green.

## accessibility-auditor gate — PASS (with live-check items owed)

- Skip link to `#main` present on every page.
- All form controls labelled: search selects/inputs have `aria-label` or `<label>`;
  filters have labels; modal fields have labels.
- BookingModal: `role="dialog"`, `aria-modal="true"`, `aria-labelledby`,
  focus trap (Tab cycles), Esc / backdrop / close-button dismiss, full-screen sheet
  on mobile, `role="status"` confirmation with the `FP-xxxx` reference.
- Tabs (featured listings, search panel): `role="tablist"`/`tab`, `aria-selected`.
- Save-heart buttons: `aria-label` + `aria-pressed`. Gallery thumbnails: `aria-label`.
- Images: every `<img>` in served HTML carries an `alt` (0 missing across all routes);
  decorative avatars use `alt=""` with the name adjacent.
- Tables: admin tables use `<th scope="col">`; actions column header is `sr-only`.
- Contrast (computed, WCAG AA, normal text ≥ 4.5:1): gold-deep on white 4.90:1 PASS;
  brand on white 12.50:1; white on brand 12.50:1; ink on gold 6.93:1; muted on white
  5.65:1; gold-soft on brand-dark 9.58:1; white on brand-dark 15.41:1. Plain gold
  #C9A227 on white is 2.42:1 — it is never used as text (only as background with ink
  text, or as decorative fills).
- Motion: `Reveal` respects `prefers-reduced-motion`; a `<noscript>` style forces
  revealed content visible.
- Honesty: stats band and admin KPIs/charts are computed from `lib/data.ts` and live
  localStorage bookings — no invented numbers. Admin date is dynamic.

## Still owed — live-browser check (no live browser available to this worker)

With the live URL, check in a real browser: search hero + tabs, listings filters/sort/
map toggle, PDP gallery + mortgage calculator + similar properties, book-a-viewing
modal end-to-end (date/time → details → confirmation ref → appears in /customer and
/admin), admin one-click demo sign in + Confirm flow, customer saved homes (heart on a
card → appears in /customer), and the 360px phone viewport for overflow/clipping.
