# Lantern Line

> Fictional company. Any resemblance to a real brand is accidental; rename if found.

## Brief

> "Create new sites, make the old ones a lot better, someone should go on them and think wow
> (btw can research more react bits etc yourself, do that and really use them)."

Subject chosen for a React Bits piece that belongs to it: a split-flap board is how a station
says "tonight". Research: `docs/research/anti-slop-design.md`, `docs/research/react-bits-catalog.md`.

## Company

- What it does: five overnight sleeper trains a night from Hamburg Hbf.
- Audience: people choosing between a flight and a night train for a city trip.
- One-liner: Sleeper trains from Hamburg.

## Page map

| Path | Purpose      | Sections                                                                     |
| ---- | ------------ | ---------------------------------------------------------------------------- |
| `/`  | Book a cabin | hero + departure board, cabins, routes and times, booking (ticket), on board |

## Plan (before code)

- **Idea from the subject:** the station at night. The departure board is the hero; the booking
  ends in a ticket; routes are drawn like a line diagram on a carriage wall.
- **Palette:** carriage green `#10291f` (ground), panel green `#173a2d`, enamel cream `#ece6d6`
  (text, 12.4:1), green-grey `#a7b8ad` (secondary, 7.4:1), signal amber `#f2b134` (actions and the
  boarding status, 8.2:1), board black `#141513` with flap `#1f201d`.
- **Type:** Big Shoulders Display (condensed signage face) for headings, prices and the board;
  Atkinson Hyperlegible Next for text.
- **Layout:** left-aligned. h1 and lead side by side over a full-width board; sections are a big
  condensed heading with content beside or below.

```
Lantern Line                 Tonight  Cabins  Routes  On board    [Book a cabin]
SLEEPER TRAINS        │ Five overnight trains leave Hamburg …
FROM HAMBURG          │ Cabins from €69 … [Book a cabin] [See the routes]
┌──────────────────────────────────────────────────────────────┐
│ 21:04  STOCKHOLM C   7   BOARDING   ← split flaps clack in   │
│ 21:38  WIEN HBF     11   ON TIME                              │
└──────────────────────────────────────────────────────────────┘
Cabins: three columns in one ruled block, price big in amber
Routes: Stockholm 21:04 → 09:52   ●────○────○────●
Book: form → TearTicket
On board: four questions
```

## Review against the defaults

| First idea                      | Why it was a default                         | Changed to                                         |
| ------------------------------- | -------------------------------------------- | -------------------------------------------------- |
| Near-black + one amber accent   | cluster 2                                    | carriage green ground; black only inside the board |
| Hero photo of a train at dusk   | stock-photo hero, and we have no real photos | the board is the hero image                        |
| Cream + serif "romance of rail" | cluster 1                                    | condensed signage grotesque, no serif              |
| Three cabin cards with icons    | SaaS card kit                                | one ruled block, no icons, the price is the visual |
| "Trusted by 200,000 travellers" | invented proof                               | the delay refund rule instead                      |

## Motion concept

One moment: the board flaps into place on load; only the first train's status keeps alternating
(BOARDING / ON TIME), like a real board. The ticket answers the visitor (drag to tear). Reduced
motion: the board shows the final text without flipping; TearTicket uses Motion's reduced-motion hook.

## Tech extras

- React Bits SplitFlapText and TearTicket, vendored unchanged in `src/vendor/react-bits/`.
- `motion` (TearTicket only, loaded with `next/dynamic` after booking).

## Decisions log

| Date       | Decision                           | Why                                                       |
| ---------- | ---------------------------------- | --------------------------------------------------------- |
| 2026-12-06 | Real city names, invented operator | places are not brands; the trains and prices are invented |
| 2026-12-06 | Board inside a real `<table>`      | screen readers get rows and columns, not flapping letters |
