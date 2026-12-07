# Fie Pa Homes v2 — Design Plan (senior-uiux-designer §2)

Business: fictional Accra property agency (buy, rent, short stay, land).
Primary goal: search → view a property → book a viewing (WhatsApp / call back as
secondary). Audience: Accra home-seekers and diaspora buyers on mid-range phones.
Brand: luxury restraint — deep green + gold, MORANA pin reference, no hype words.

## Colour (tokens, exact)
- brand #0C3B2E, brand-dark #082A20, gold #C9A227, gold-soft #E9C96F,
  gold-deep #8A6D1B (gold text on light, passes AA), ink #14201B, muted #5A6B62,
  paper #FFFFFF, cream #FAF7F1, border #E7E1D6, field #F1EDE4,
  success #15803D, success-bg #E7F2EA, warning-bg #FBF3D9.
- Radius: card 16px, pill 999px.

## Type
- Marcellus (display serif, headlines only) + Jost (body/UI 400/500/600/700).
- Scale: hero 56/1.05, section H2 32/1.15, card title 20/1.3, body 16/1.6,
  small 14/1.5. Sentence case UI text.

## Layout concept
Max width 1280px, 12-col grid, 8px spacing scale. Hero is the signature:
full-bleed real house photo, white search panel overlapping the bottom edge,
tabs Buy / Rent / Short Lease / Land. Everything below is quiet and disciplined:
area chips, 3-col listing grid, type tiles, stats band (data only), agents,
services, guides, alerts, deep footer.

```
+--------------------------------------------------------------+
| top bar (dark green, phone · email · Login/Sign up)          |
| header: [FP] Fie Pa   Buy Rent Short Stay Land Agents Advice |
| HERO PHOTO — "Find your dream home in Accra"                 |
|   [ Buy | Rent | Short Lease | Land ]                       |
|   [ Location | Type | Min–Max Price | Beds ] [ Search ]      |
+--------------------------------------------------------------+
| Popular areas (chips w/ counts)  |  Featured listings (tabs)  |
| Property types (5 photo tiles)   |  Stats band (data only)    |
| Featured agents (4 photo cards)  |  Services / Guides / Alerts|
| Footer (deep links, legal, social)                           |
+--------------------------------------------------------------+
```

## Signature element
The search panel — the single most recognisable portal element (meqasa-style
tabs + fields over a real photo). Second signature: the book-a-viewing modal
(date/time slots → contact → confirmation, FP-xxxx reference).

## Principles
1. Real photos everywhere; no colour block ever stands in for a photo.
2. Prices always GH₵ with the basis labelled (outright / month / night).
3. Honest numbers only: area counts, type counts, agent listing counts, and
   stats all come from lib/data.ts — nothing invented.
4. One orchestrated motion moment (hero entrance); the rest is quiet.
   Transform/opacity only, reduced-motion respected.
5. Luxury restraint: green + gold + cream, generous whitespace, no gradients
   as imagery, no ALL-CAPS hype, no numbered markers on non-sequences.

## FigCraft frames (fie-pa-homes-v2.figcraft)
1. Homepage — all 10 sections, real photos in every slot.
2. Listing Card — one full card, annotated.
3. Property Detail — gallery, facts, agent card, calculator.
4. Admin Dashboard — KPI cards + bookings table.
Tokens exported as Tailwind (@theme) into app/globals.css.
