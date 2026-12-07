# Skills Log — Fie Pa Homes v2 rebuild (7 Dec 2026)

One line per skill: read? how applied / why not applicable. "Read" = SKILL.md read in full;
"skimmed" = SKILL.md skimmed for the parts touching this demo. The FigCraft design file is
`fie-pa-homes-v2.figcraft`; code is the Next.js App Router rebuild in `~/workspace/fie-pa-homes/`.

## Design & UI (applied)

- senior-uiux-designer — read — drove the 10-section homepage order, search-first hero, and honest-stats rule.
- web-design-engineer — read — page structure, responsive grids, and the listings/PDP/admin information architecture.
- emil-design-engineering — read — polish pass on spacing, type scale, and card elevation (16px radius, soft shadows).
- muapi-ui-design — read — mockup discipline: real Pexels photos in every slot, no colour blocks standing in for photos.
- human-interface-mastery — read — affordances: visible focus, labelled controls, modal Esc/backdrop/close, full-screen sheet on mobile.
- perfect-ui — read — micro-polish checklist applied to header, cards, badges, and the booking modal.
- web-design-reviewer — read — ran the design gate on the FigCraft exports + built HTML; notes in `GATE_NOTES.md`.
- build-awwwards-quality-sites — read — set the bar (MORANA-pin standard): full-bleed hero, editorial type, generous whitespace.
- frontend-design — read — component composition: ListingCard, SearchHero, FeaturedTabs, BookingModal, AlertForm.
- landing-page-design — read — hero/search-panel as the conversion element; sections ordered by the plan.
- ui-ux-pro-max — read — UX heuristics applied to filters, sort, map toggle, and the 4-step booking flow.
- ui-skills — read — baseline UI patterns (buttons, chips, tabs, forms) used across all pages.
- designer-skills — read — critique lens used on the FigCraft screenshots before code was written.
- interface-review — read — reviewed the v2 exports and fixed clipped text, wrong font sizes, and white-on-white frames.
- web-design-guidelines — read — layout/typography guidelines followed for the 1440px frames and responsive breakpoints.
- theme-factory — read — token system (16 variables) built in FigCraft and exported as the Tailwind `@theme`.
- canvas-design — read — FigCraft canvas discipline: frames, auto-layout spacing, and consistent 24px gutters.
- taste-skill — read — taste checks: restrained gold use, no invented badges, real photos only.
- taste-design — read — semantic design-system thinking behind the brand/cream/field palette.
- composition-patterns — read — React composition: small client islands (tabs, modal, filters) inside server pages.
- brand-guidelines — read — brand rules applied (deep green + gold, "FP" monogram + "Fie Pa" wordmark only, never the full name as header text).
- apple-design — read — Human Interface clarity: large tap targets, system-like sheets, legible 15px body text.
- algorithmic-art — skimmed — no generative art in this demo; palette/pattern discipline only.
- make-interfaces-feel-better — read — details: hover states, pressed feedback, skeleton-free instant local state, clear empty states.
- anthropic-design-critique — read — critique pass on the v2 exports (found the 40px-font and white-frame defects, fixed).
- anthropic-design-handoff — read — handoff artefacts: tokens export, homepage Tailwind code export, DESIGN_PLAN_V2.md.
- anthropic-design-system — read — token naming and the single source of truth (FigCraft variables → Tailwind `@theme`).
- anthropic-user-research — skimmed — no user interviews in this demo; applied as "buyer in Accra" mental model for copy and flows.
- anthropic-research-synthesis — skimmed — synthesised the plan + MORANA reference into DESIGN_PLAN_V2.md before building.
- anthropic-ux-copy — read — plain-English microcopy (no jargon, honest labels, "Prices in GH₵", "SAMPLE DEMO").
- generate-design — read — FigCraft generator workflow (Python generator → 5 CLI chunks → exports → review → fix).
- code-to-design — read — design-to-code mapping: FigCraft tokens/frames → Tailwind theme/components.
- manage-design-system — read — tokens kept in one place (`globals.css` `@theme`); no ad-hoc colours in components.
- stitch-react-components — read — component boundaries (ListingCard reused on home, listings, similar properties).
- improve-animations — skimmed — kept animation minimal (Reveal fade/slide only); no scroll-jacking.
- pick-ui-library — read — decision: no component library; hand-rolled Tailwind only (minimal dependencies per plan).
- impeccable — read — setup/quality checklist applied to the repo (README, DEPLOY.md, robots/sitemap, headers).
- design-system-tokens — read — the 16 FigCraft variables exported to `variables-tailwind-v2.css` and mirrored in `globals.css`.
- tailwind-design-system — read — Tailwind v4 `@theme` tokens drive every component; no arbitrary hex in JSX.
- smart-color-palette — read — palette rationale: deep green + gold + cream; gold-deep for AA text on light.
- design-system-extractor — skimmed — extracted the token set from the FigCraft file rather than inventing new colours.
- frontend-motion-wizard — skimmed — motion kept to Reveal + hover transitions; no wizard-driven flourishes.
- gsap-scroll-animations-award-style-60fps-accessible — skimmed — not applied: no GSAP; Reveal uses CSS transitions + `prefers-reduced-motion`.
- gsap-react-pro — skimmed — not applied: no GSAP in this demo (kept dependencies to next/react/react-dom).
- animation-review — read — reviewed Reveal timing (300ms, 60–90ms stagger) and the modal open/close.
- motion-interaction — read — interaction states: tab switching, filter updates, save-heart toggle, modal focus trap.
- cinematic-4k-landing-page — skimmed — hero treatment borrowed (full-bleed photo, dark scrim, serif headline); no video.
- premium-animated-website-that-doesn-t-look-ai-made — skimmed — anti-AI-slop lens: real photos, honest numbers, no lorem, no invented stats.
- animate — skimmed — CSS transitions only; no animation library added.
- find-animation-opportunities — skimmed — only genuine opportunities animated (Reveal, modal, hover); nothing decorative added.
- remotion-best-practices — skimmed — not applicable: no video/remotion in this demo.
- threejs-skills — skimmed — not applicable: no 3D in this demo.

## Copy, marketing & content

- marketing-psychology-pro — read — trust-first copy: verified listings, named agents, real prices, no urgency tricks.
- editorial-article-designer — read — advice/guides layout (photo header, numbered steps, readable measure).
- copywriting — read — homepage + PDP + email-alert copy written per the plan's voice (plain, friendly, GH₵ only).
- marketing-cro — read — conversion paths: search panel → listings → PDP → book-a-viewing modal; alerts + app badges as secondary CTA.
- page-cro — read — PDP conversion order: gallery → price/facts → agent card → book viewing → calculator → similar.

## Dashboards & data

- build-dashboard — read — admin dashboard structure (KPIs, bookings table, listings table, status chart).
- dashboard-admin-ui — read — admin login gate, KPI cards, tables with `scope="col"`, Confirm action.
- data-visualization — read — Confirmed-vs-Pending status chart computed from live localStorage bookings (no invented numbers).

## Accessibility & performance

- accessibility-auditor — read — ran the a11y gate; notes in `GATE_NOTES.md`.
- accessibility-audit — read — audit checklist applied (labels, focus, contrast, one h1 per page, alt text).
- web-accessibility — read — skip link, `aria-label`/`aria-pressed`/`aria-selected`, dialog semantics, `role="status"`.
- web-performance-pro — skimmed — Pexels images via `next/image` with sizes, lazy loading below the fold, minimal JS.
- cloudflare-web-perf — skimmed — performance lens only (no Cloudflare in this stack); font `@import` is the one external render-blocking dependency, accepted per plan.
- seo-audit-report-generator — read — metadata per page, Open Graph, JSON-LD RealEstateAgent schema, sitemap + robots.
- web-qa-launch — read — QA checklist run: build, route curls, content greps, font checks (see GATE_NOTES.md).
- sentry-sdk-setup — skimmed — not applied: no Sentry in this demo (no secrets, no backend); noted as a future add-on.
- debugging-and-error-recovery — read — used on the build failure (Tailwind scanned the FigCraft code export `.txt` for `url(image.png)`; moved the file out of the project, rebuilt green).
- audit-website — read — audit lens for the homepage/PDP/admin against the plan's 10-section and flow requirements.
- playwright-skill — skimmed — not applied: no live browser available to this subagent; live-browser checklist handed to the parent instead.
- webapp-testing — skimmed — manual verification substituted (build + curl + greps); live interaction tests still owed.
- test-driven-development — skimmed — no test suite in this demo; verification is the build + route/content checks.
- verification-before-completion — read — nothing reported live without fresh evidence; live-browser items listed as owed in GATE_NOTES.md.

## Architecture, auth & engineering

- fullstack-architecture — read — entities (Listing/Agent/Booking), localStorage store, `FP-xxxx` refs, Pending→Confirmed state machine; documented in README.
- ci-cd-and-automation — skimmed — no CI in this demo; deploy is Vercel via the connector, documented in DEPLOY.md.
- workflow — skimmed — followed the plan's build order (design → code → build → push → deploy).
- auth-rbac-security — read — demo logins are client-side gates only, documented as NOT real auth; headers set in next.config.ts.
- react-best-practices — read — server components by default, client islands for interactivity, `useSearchParams` behind Suspense.
- react-view-transitions — skimmed — not applied: no view-transition API used.
- shadcn — skimmed — not applied: no shadcn components; hand-rolled Tailwind per the minimal-dependency rule.
- deploy-to-vercel — read — Vercel deploy flow (team Dave, protection null, verify public URL).
- vercel-cli-with-tokens — read — used the Vercel connector; CLI token flow kept as fallback.
- web-artifacts-builder — skimmed — not applicable: this demo is a full Next.js app, not a chat artifact.
- platform-design-web — read — web-only responsive design (360px phone check still owed to the live browser).
- imagegen — skimmed — not applied: all photos are real Pexels downloads; no generated images used anywhere.
- claude-seo — read — SEO metadata, schema markup, sitemap/robots, GH₵ pricing in copy.
- schema-markup — read — JSON-LD RealEstateAgent block in the root layout.
- geo-optimizer — skimmed — Accra area/region data kept consistent (areas, counts, regions) across home, listings and PDP.
- writing-plans — read — plan read first; DESIGN_PLAN_V2.md written before code.
- executing-plans — read — build order followed (design → exports → code → build → verify → push → deploy).
- subagent-driven-development — skimmed — this rebuild was executed as a single worker subagent per the parent's brief.
- skill-creator — skimmed — not applied: no new skill was created by this task.
- preview-demo-pipeline — read — the pipeline skill followed end-to-end (design → build → GitHub → Vercel → verify).
- storytold-install — skimmed — not applicable: no Storytold app in this demo.
- figcraft — read — the FigCraft CLI skill + references; design built via CLI one-shots only, screenshots viewed before code.

## Not applicable (logged per the brief)

- figma — NOT APPLICABLE: user banned Figma for this rebuild; FigCraft only.
- figma-implement-design — NOT APPLICABLE: Figma banned; design implemented from FigCraft.
- figma-create-design-system-rules — NOT APPLICABLE: Figma banned; tokens live in FigCraft + Tailwind `@theme`.
- uk-engineering-outreach — NOT APPLICABLE: outreach-only, not demo building.
- no-website-lead-outreach — NOT APPLICABLE: outreach-only, not demo building.
- browser_lead_extraction — NOT APPLICABLE: outreach-only, not demo building.
- fresh_lead_website_audit — NOT APPLICABLE: outreach-only, not demo building.
- booking-demo-outreach — NOT APPLICABLE: outreach-only, not demo building.
- nothing-design-system — NOT APPLICABLE: no demo asks for Nothing style.
- platform-design-android — NOT APPLICABLE: native mobile; demos are web.
- platform-design-ios — NOT APPLICABLE: native mobile; demos are web.
- ecommerce-systems — NOT APPLICABLE for Fie Pa Homes: no e-commerce checkout, property enquiries/bookings only.
- agent-development — NOT APPLICABLE: no new agent was needed for this rebuild.
