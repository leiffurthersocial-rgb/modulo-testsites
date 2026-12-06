# Tarrow Machine Works

> Fictional company. Any resemblance to a real brand is accidental; rename if found.

## Brief

> "Create a new testsite, but first do some research … how to design a website so it doesn't look
> like slop … design rules and e.g. the design 'taste' skill." Elements to use: React Bits TechText
> and ParticleText.

The research is `docs/research/anti-slop-design.md`. This site is the test of it.

## Company

- What it does: a CNC workshop (eight people, five machines) making 1 to 200 parts at a time.
- Audience: engineers at labs and small scientific-instrument companies who need a few precise
  parts quickly and want proof they were measured.
- One-liner: CNC parts for scientific instrument makers.

## Page map

| Path | Purpose               | Sections                                                                   |
| ---- | --------------------- | -------------------------------------------------------------------------- |
| `/`  | Get a drawing sent in | hero + facts, tolerance figure, parts, order steps, machines, prices, form |

## Tone of voice

Plain and specific, like a good workshop email: materials, quantities, days, euros. No adjectives
doing a number's job. The h1 names the category and the buyer; every heading names a thing; the
one action is "Send a drawing" everywhere.

## Plan (written before code)

- **Idea from the subject:** the paperwork of a machine shop. Drawings, title blocks, inspection
  reports and spec tables are how this trade communicates, so the page is built from tables and
  measured figures instead of cards.
- **Palette** (from the workshop floor):
  - Aluminium `#e8eae7`: ground (bar stock, cool grey-green; not cream, not white)
  - Drawing paper `#f3f4f2`: tables and the form
  - Graphite `#1c2023`: text, 13.6:1
  - Pencil `#555c62`: secondary text, 5.6:1
  - Engineer's blue `#1d3a9e`: the one action color, 8.1:1 (the marking blue machinists paint on
    metal before scribing lines)
  - Brass `#8a5d12`: construction marks on the tolerance figure only
- **Type:** Archivo variable, one family, used at three widths: 125% for the wordmark, ~80% for
  headings and figures, 100% for text. Scale 1.333 from 17px. Tabular figures for every number.
- **Layout:** left-aligned on a 76rem wrap. Sections are a narrow heading column + a wide content
  column, like a drawing's notes beside the view.

```
Tarrow            Parts  How an order runs  Machines  Prices   [Send a drawing]
──────────────────────────────────────────────────────────────────────────────
CNC parts for scientific                         │ Quote
instrument makers                                │ within one working day
lead (one sentence)                              │ Lead time …
[Send a drawing] [See price examples]            │ Batch size …
──────────────────────────────────────────────────────────────────────────────
                 ±0.005 mm   ← TechText: dimension lines, metric guides
standard-tolerance note                                    pointer hint
──────────────────────────────────────────────────────────────────────────────
Parts we make        │ table: part / material / quantity / lead time
How an order runs    1 ─── 2 ─── 3 ─── 4 ─── 5   (a real sequence)
Machines             │ definition list
Price examples       │ table + setup fee
Send a drawing       │ form
[ title block: company | workshop | hours | quotes ]
```

- **Principles:** 1) every number is a real spec, never a vanity stat; 2) structure carries
  information (tables, a title block, steps that really are steps); 3) one bold move, the
  tolerance figure; everything else quiet.

## Review against the defaults (before building)

| First idea                                     | Why it was a default                         | Changed to                                          |
| ---------------------------------------------- | -------------------------------------------- | --------------------------------------------------- |
| Near-black ground + orange "industrial" accent | cluster 2 (dark + one bright accent)         | light aluminium grey + engineer's blue              |
| Blueprint: blue ground, white lines, mono      | the obvious engineering costume; mono labels | blue only as the action color; no mono font         |
| Hairline rules, zero radius everywhere         | broadsheet cosplay (cluster 3)               | 3px radius; rules only where tables need them       |
| Three capability cards with icons              | SaaS card kit, icon chips                    | a parts table with real columns                     |
| Stat strip "15 years · 2M parts · 99.8%"       | invented proof, big-number hero              | three facts a buyer needs (quote, lead time, batch) |
| Space Grotesk / JetBrains Mono                 | the "tasteful technical" font cluster        | Archivo at different widths                         |
| ALL-CAPS eyebrows ("CAPABILITIES")             | template chrome                              | headings that name the thing                        |

Is blue-on-grey a vendor-named default ("dark blue/slate")? The ground is light, the blue is used
in one role, and it comes from the trade's own marking fluid. Kept, on purpose.

## Motion concept

One moment: TechText draws the tolerance with its `metrics` intro once on load, then answers the
pointer (construction marks near the cursor; characters can be dragged and spring back).
Everything else only answers actions: button color, link underline. Reduced motion: TechText skips
the intro and idle sweep; the CSS reset removes transitions.

## Tech extras

- TechText (React Bits, element #4) copied to `src/components/tech-text.tsx`, loaded with
  `next/dynamic` (`ssr: false`). A static figure in the same font sits underneath as the server
  render, so there is no empty box and no layout shift. The canvas has `role="img"` + `aria-label`.
- No other libraries.

## Decisions log

| Date       | Decision                                                                                 | Why                                                                                                                                                                                                                             |
| ---------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-06 | TechText, not ParticleText                                                               | dimension lines and metric guides are this trade's language; particles say nothing about machining. ParticleText stays in the element library for a site about sensing or sound.                                                |
| 2026-12-06 | No testimonials, ratings or client logos                                                 | demo honesty and the research: invented proof is a tell                                                                                                                                                                         |
| 2026-12-06 | Numbered steps only in "How an order runs"                                               | it is a real sequence                                                                                                                                                                                                           |
| 2026-12-06 | Footer as a drawing title block                                                          | the trade's own layout for company, address and contact                                                                                                                                                                         |
| 2026-12-06 | "What we need from a drawing": an original lens-cell drawing with Crosshair (React Bits) | Shows the shop reads drawings the way a buyer sends them. The crosshair locks onto dimensioned features; the four rules beside it are what actually speeds up a quote.                                                          |
| 2026-12-06 | Price estimator with Counter (React Bits)                                                | A hard fact you can play with: material and quantity change the per-part price, and the setup cost spreading over the batch is visible. The formula and its limits are stated under it.                                         |
| 2026-12-06 | React Bits sources moved to `src/vendor/react-bits/`, unchanged                          | So they can be diffed against upstream; typed at the props boundary.                                                                                                                                                            |
| 2026-12-06 | Hero: the lens cell machined live in three.js, beside a machine readout                  | The product is the effect: the part in the drawing is cut in front of you from a real program (face, profile, bore, seat, drill). The readout shows the actual tool, feeds and the true machine time, labelled as shown faster. |
| 2026-12-06 | Inspection report section                                                                | A measured result for the same part, with each feature on its tolerance band. Proof that isn't a testimonial.                                                                                                                   |
| 2026-12-06 | Poly Haven "Auto Service" HDRI for reflections                                           | Neutral workshop light; the first HDRI tried was warm wood and turned the aluminium brown.                                                                                                                                      |
