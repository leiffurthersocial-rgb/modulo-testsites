# Aurum Atelier

> Fictional company (setup proof site #1). Any resemblance to a real brand is accidental.

## Brief

Proof site for the repo foundation: a dark, serif, luxury brand. 2 pages. Must look nothing like Byteloop.

## Company

- What it does: small workshop making hand-cast jewellery from recycled gold.
- Audience: buyers of considered, made-to-order pieces.

## Page map

| Path          | Purpose    | Sections                             |
| ------------- | ---------- | ------------------------------------ |
| `/`           | Maison     | Hero + CSS gem, three pillars, quote |
| `/collection` | Collection | Intro, 6-item grid                   |

## Art direction

- Palette: near-black #0d0b09, ivory #efe6d6, antique gold #c8a25c.
- Type: Cormorant Garamond (display, light + italic), Manrope (small caps-style labels and body).
- Layout: 12-col, generous margins, hairline rules.
- Imagery: none; CSS-only gems.

## Motion concept

Slow rise-and-fade on scroll via CSS `animation-timeline: view()` (no JS). Off under `prefers-reduced-motion` and in browsers without scroll-driven animations.

## Decisions log

| Date       | Decision             | Why                                       |
| ---------- | -------------------- | ----------------------------------------- |
| 2026-12-04 | No JS motion library | Proves a site can ship zero animation JS. |
