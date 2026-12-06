# Fennick Lido

> Fictional company. Any resemblance to a real brand is accidental; rename if found.

## Brief

> "Create new sites, make the old ones a lot better, someone should go on them and think wow
> (btw can research more react bits etc yourself, do that and really use them)."

Subject chosen for a React Bits piece that belongs to it: ripples belong to water. Research:
`docs/research/anti-slop-design.md`, `docs/research/react-bits-catalog.md`.

## Company

- What it does: a council-run 1934 outdoor pool, heated to 25 °C, open all year.
- Audience: local swimmers checking times and prices; first-timers deciding whether to go in winter.
- One-liner: Heated outdoor pool in Fennick Park.

## Page map

| Path | Purpose                | Sections                                                                       |
| ---- | ---------------------- | ------------------------------------------------------------------------------ |
| `/`  | Get people to the pool | hero (open now, h1, the water), facts, lanes today, prices + buy, getting here |

## Plan (before code)

- **Idea from the subject:** look down into the pool. The hero is the floor under water; the
  timetable is the pool from above, one band per pair of lanes.
- **Palette:** tile white `#f3f8f8` (ground), lane navy `#102c45` (text, 13.3:1), pool blue
  `#0b5f99` (actions, 6.3:1), shallow water `#cdeef4` (the lanes section), deckchair yellow
  `#f6c445` (open now, lessons), depth-mark red `#c8372d` (only on the painted depth marks).
- **Type:** Josefin Sans (1930s geometric proportions) for headings and figures; Karla for text.
- **Layout:** left-aligned text over a full-bleed rounded water panel; facts as a three-column
  ruled row; prices as a ruled list (no cards).

```
FENNICK LIDO              Lanes today  Prices  Getting here     (Buy a swim)
(Open now, until 21:00)
Heated outdoor pool          │ A 50-metre lido from 1934 …
in Fennick Park              │ (Buy a swim) (See today's lanes)
╭──────────────────────────────────────────────────────────────╮
│  ▒▒ tiles ▒▒ ━━━━━━━━ lane line ━━━━━━━━  ← ripples here     │
╰──────────────────────────────────────────────────────────────╯
Water 25 °C   │ Pool 50 × 20 m, 8 lanes │ Open 06:30–21:00
Lanes today: [Lanes 1–2 | Slow ……… | Lessons | Slow]
Prices: ruled list + buy form
Getting here: four short facts
```

## Review against the defaults

| First idea                   | Why it was a default           | Changed to                                          |
| ---------------------------- | ------------------------------ | --------------------------------------------------- |
| Stock photo of swimmers      | stock imagery, invented people | an original drawing of the pool floor, rippled live |
| Ocean-blue gradient hero     | gradient wash, decorative      | flat tile white; the only blue is water and actions |
| Cream + serif "heritage"     | cluster 1                      | cool white, geometric 1930s sans                    |
| Opening hours in three cards | card kit                       | a timetable drawn as lanes                          |
| "Loved by 30,000 swimmers"   | invented proof                 | water temperature and pool size                     |

## Motion concept

One moment: the water. It answers the pointer only (no autoplay). Reduced motion: the component
keeps still; the static SVG is underneath anyway. Everything else is still.

## Tech extras

- React Bits RippleDistortion, vendored unchanged in `src/vendor/react-bits/`, loaded with
  `next/dynamic` (`ssr: false`). Needs `ogl`.

## Decisions log

| Date       | Decision                                                | Why                                            |
| ---------- | ------------------------------------------------------- | ---------------------------------------------- |
| 2026-12-06 | "Open now" computed in the browser after mount          | the visitor's clock, no hydration mismatch     |
| 2026-12-06 | Lane chart is `aria-hidden` with a real table beside it | a drawing for eyes, a table for screen readers |
