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

| Path       | Purpose         | Sections                                                                                                 |
| ---------- | --------------- | -------------------------------------------------------------------------------------------------------- |
| `/`        | Home            | Aurora hero (h1, 2 actions, three facts), energy panel, what the battery does (list), 3 steps, final CTA |
| `/pricing` | Pricing + quote | Aurora header, 3 plans, mock quote form, FAQ                                                             |

## Tone of voice

Calm, concrete, warm. Short sentences, real-feeling numbers, no hype words.

## Art direction

- Palette (from the reference): near-black #0a0a0c; aurora red #b8322a, orange #d4673a, amber #c99a3c;
  accent #f0743e; off-white CTAs.
- Type: Hanken Grotesk (tight tracking, semibold display, tabular figures). No mono.
- Layout: centered hero, 6xl container, hairline borders, glass surfaces.
- Imagery: none. The product UI (energy panel) is the hero image; all icons are original SVG.

## Motion concept

Aurora blobs drift on 26–40s CSS loops (transform only): the page's one ambient moment. Nothing
else moves on its own. CTAs lift 1px on hover. All of it is off under `prefers-reduced-motion`.

## Tech extras

None. No animation library needed.

## Decisions log

| Date       | Decision                                                                   | Why                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ---------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-05 | Business: home solar + battery ("Kilnlight")                               | The reference's ember palette reads as sunlight and warmth, which suits energy. User said "another kinda business" without naming one.                                                                                                                                                                                                                                                                                                   |
| 2026-12-05 | Replace OS download buttons with "Get a free quote" / "Book a roof survey" | Same layout, but real Apple/Windows logos are trademarks and don't fit the business.                                                                                                                                                                                                                                                                                                                                                     |
| 2026-12-05 | Rating badge instead of a Product Hunt badge                               | No real brands on demo sites.                                                                                                                                                                                                                                                                                                                                                                                                            |
| 2026-12-05 | Command bar → live home-energy panel                                       | Keeps the reference's strongest element, translated to this product.                                                                                                                                                                                                                                                                                                                                                                     |
| 2026-12-05 | Header nav links hidden below md                                           | The pill nav can't fit 4 links at 360px; the CTA stays visible and the footer repeats the nav.                                                                                                                                                                                                                                                                                                                                           |
| 2026-12-06 | Anti-slop pass (see `docs/research/anti-slop-design.md`)                   | Kept what the brief asked for (aurora, colors, centered hero, glass nav, app panel). Removed: pill badge, gradient headline word, invented stats strip, rating badge and testimonial (fake proof), icon-chip feature cards, ALL-CAPS mono eyebrows, `·`-joined mono line, pulsing Live dot and ticking value, "Most chosen" tier, icons in buttons. Inter → Hanken Grotesk. h1 now names the category; the first screen shows the price. |
