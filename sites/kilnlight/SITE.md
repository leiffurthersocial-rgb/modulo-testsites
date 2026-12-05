# Kilnlight

> Fictional company. Any resemblance to a real brand is accidental; rename if found.

## Brief

"Build a site like this but for another kinda business but same kinda aurora style and keep the
colors." (with a screenshot of a dark launcher-app landing page, see design/references.md)

## Company

- What it does: home battery + solar systems that learn the household's daily rhythm.
- Audience: homeowners with (or planning) rooftop solar; families worried about bills and outages.
- One-liner: Sunlight by day, power all night.

## Page map

| Path       | Purpose         | Sections                                                                                                                                                      |
| ---------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`        | Home            | Aurora hero (badge, gradient headline, 2 CTAs, mono line), live energy panel, stats strip, 6 features, 3 steps, testimonial, final CTA, floating rating badge |
| `/pricing` | Pricing + quote | Aurora header, 3 plans, mock quote form, FAQ                                                                                                                  |

## Tone of voice

Calm, concrete, warm. Short sentences, real-feeling numbers, no hype words.

## Art direction

- Palette (from the reference): near-black #0a0a0c; aurora red #b8322a, orange #d4673a, amber #c99a3c;
  headline gradient #f8d3a3 → #f0935f → #e5534b; accent #f0743e; off-white CTAs.
- Type: Inter (tight tracking, semibold display), Geist Mono for small technical lines.
- Layout: centered hero, 6xl container, hairline borders, glass surfaces.
- Imagery: none. The product UI (energy panel) is the hero image; all icons are original SVG.

## Motion concept

Aurora blobs drift on 26–40s CSS loops (transform only). The panel's "Live" dot pulses and the solar
reading ticks every ~2s. CTAs lift 1px on hover. All of it is off under `prefers-reduced-motion`.

## Tech extras

None. No animation library needed.

## Decisions log

| Date       | Decision                                                                   | Why                                                                                                                                    |
| ---------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-05 | Business: home solar + battery ("Kilnlight")                               | The reference's ember palette reads as sunlight and warmth, which suits energy. User said "another kinda business" without naming one. |
| 2026-12-05 | Replace OS download buttons with "Get a free quote" / "Book a roof survey" | Same layout, but real Apple/Windows logos are trademarks and don't fit the business.                                                   |
| 2026-12-05 | Rating badge instead of a Product Hunt badge                               | No real brands on demo sites.                                                                                                          |
| 2026-12-05 | Command bar → live home-energy panel                                       | Keeps the reference's strongest element, translated to this product.                                                                   |
| 2026-12-05 | Header nav links hidden below md                                           | The pill nav can't fit 4 links at 360px; the CTA stays visible and the footer repeats the nav.                                         |
