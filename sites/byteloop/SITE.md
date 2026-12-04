# Byteloop

> Fictional company (setup proof site #2). Any resemblance to a real brand is accidental.

## Brief

Proof site for the repo foundation: a bright, mono, tech-startup look. 2 pages. Must look nothing like Aurum Atelier.

## Company

- What it does: developer tool for typed, replayable event pipelines.
- Audience: backend engineers at small product teams.

## Page map

| Path       | Purpose | Sections                                                      |
| ---------- | ------- | ------------------------------------------------------------- |
| `/`        | Product | Hero + animated terminal, 4 features, changelog signup (mock) |
| `/pricing` | Pricing | 3 plans                                                       |

## Art direction

- Palette: paper #fbfbf8, ink #0b0b0f, electric blue #3b3bff, acid lime #d7ff3a.
- Type: JetBrains Mono (body), Space Grotesk (display).
- Layout: hard 1px rules, offset "brutalist" shadows, 32px graph-paper hero.

## Motion concept

Terminal lines appear one by one (Motion, dynamically imported, client-only). Under reduced motion all lines show at once. Buttons nudge on hover (CSS).

## Tech extras

- `motion` (site-only dependency).

## Decisions log

| Date       | Decision                | Why                                                     |
| ---------- | ----------------------- | ------------------------------------------------------- |
| 2026-12-04 | Motion via next/dynamic | Proves heavy libraries stay on this site's routes only. |
