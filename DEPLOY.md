# Deploy — Fie Pa Homes (v2 rebuild)

## 1. GitHub repo

Repo exists: https://github.com/africanwealthclub-oss/fie-pa-homes (Public, empty,
created by the user in Chrome). It must be selected in the GitHub App installation
(https://github.com/apps/meta-muse-ai/installations/new) before any push works —
a 403 "Resource not accessible by integration" means that step is still owed.
Push this folder to `main` via `github push_files`, owner `africanwealthclub-oss`,
repo `fie-pa-homes` (text files only; the `.figcraft` design file stays in the
workspace and is shared as a workspace link).

## 2. Vercel

- Team: **Dave** (team_Q33NL1T9W9fsQyEkOMUZX78B, slug dave-da3c, hobby).
- Project: `fie-pa-homes` → https://fie-pa-homes-dave-da3c.vercel.app
- If a new project is created, set `ssoProtection` / `passwordProtection` to
  `null` right after creating it (new projects inherit the team's deployment
  protection), then verify the public URL loads without a login.
- Link the Vercel project to the GitHub repo once the push succeeds.

## 3. Verify after deploy

- `/` loads, hero + search panel render, no console errors.
- `/listings` filters and sort work; map view toggles.
- `/listings/east-legon-villa` — gallery, Book a viewing modal, mortgage
  calculator.
- Book a viewing end-to-end: pick a day/time, submit, see the confirmation
  with an `FP-xxxx` reference; the booking then appears in `/customer` and in
  `/admin` (after the one-click demo sign in).
- `/admin` one-click demo sign in works; Confirm button flips a booking to
  Confirmed.
- `/sitemap.xml` and `/robots.txt` respond.

## 4. Known demo limits

- Bookings live in the visitor's browser localStorage only — they do not sync
  across devices and are not real bookings.
- Maps are live OpenStreetMap embeds (no API key): the listings map view and the
  property detail Location section both render real OSM tiles centred on the
  property's coordinates.
- The admin/customer logins are demo gates, not real auth (see README).
