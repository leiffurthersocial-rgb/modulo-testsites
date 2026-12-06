# Ostrel Glass Foundry

Fictional. A small foundry that casts thick glass floor tiles, pavement lights and rooflight
blocks for architects and builders. Invented name, checked on the web on 2026-12-06 (no company
found).

## Brief

From the owner: make a site people are genuinely impressed by ("how did he do that"), using
something like React Bits Pro's Spectral Tiles as a background, and make sure the design fits
the purpose of the site.

## Company

- Ostrel Glass Foundry, Unit 3, Kiln Lane (invented address), founded 1987.
- Casts 40 mm glass tiles in sand moulds, anneals them for three days, grinds and tests them.
- Sells: walk-on floor tiles, pavement lights (tiles in cast-iron frames), rooflight blocks.
- Customers: architects, contractors, people restoring old pavement lights.

## Page map

One page: hero (the lit floor) → products and loads → colours → how a tile is made (annealing
curve) → order a sample tile → FAQ → footer.

## Tone of voice

A foundry foreman explaining a product to an architect: loads in kN, sizes in mm, honest about
lead times and what glass can't do. No "crafted", no "elevate".

## Plan (written before code)

Colours (dark: the product is seen lit from below, at night, in a street or a basement):

| Hex       | Role                                                    |
| --------- | ------------------------------------------------------- |
| `#0b0e0f` | background: wet basalt at night                         |
| `#141a1b` | surface: cards, form                                    |
| `#ece8df` | text: warm paper white (15.9:1)                         |
| `#9ba5a2` | muted text (7.4:1)                                      |
| `#bfe6de` | accent: sea-glass glow; buttons and the one highlight   |
| `#e8a54b` | hot glass: only on the furnace temperature in the curve |

Type: **Bodoni Moda** (optical sizes) for headings: hairline serifs read like light on a glass
edge. **Schibsted Grotesk** for text and figures. Not Inter, not Geist.

Wireframe (desktop):

```
+--------------------------------------------------------------+
| Ostrel                      Tiles  Colours  How  Samples  [Order a sample] |
|                                                              |
|  [ full-bleed WebGL floor: glass tiles lit from below,      ]|
|  [ light follows the pointer, click sends a ripple          ]|
|  H1 Cast glass floor tiles                                   |
|     and pavement lights                                      |
|  lead + hard fact: 15 kN/m², 3 weeks                         |
|  [Order a sample tile] [See the loads]     colour: o o o o o |
+--------------------------------------------------------------+
| Products: 3 columns as a spec table (size, load, frame)      |
| Colours: 5 cast swatches, names and what they suit           |
| How a tile is made: annealing curve (SVG) + 5 short steps    |
| Sample form (mockSubmit)                     | FAQ            |
| footer                                                       |
+--------------------------------------------------------------+
```

The one bold move: **the hero is the product.** An original fragment shader draws a floor of
thick cast-glass tiles seen at an angle, lit from below by slowly drifting lights. The pointer
is a lamp under the floor; a click sends a ripple of light through the tiles; the colour
swatches recast the whole floor in that glass. Idea taken from React Bits Pro "Spectral Tiles"
(frosted glass tiles lit from below); the code is written from scratch (Pro source is paid and
not used).

## Review against the defaults (before building)

| Default I'd reach for                     | Instead                                                 |
| ----------------------------------------- | ------------------------------------------------------- |
| Purple/blue gradient blob behind the hero | the product itself, lit, in its real glass colours      |
| Inter + a geometric display               | Bodoni Moda + Schibsted Grotesk                         |
| "Crafted with passion" hero               | "Cast glass floor tiles and pavement lights" + loads    |
| Feature cards with icons                  | one spec table, numbers right-aligned                   |
| Testimonials / client logos               | none: loads, sizes, lead times                          |
| Fade-up on every section                  | still page; only the hero moves                         |
| Numbered 01/02/03 process                 | the annealing curve itself, with the steps placed on it |

## Motion concept

One orchestrated moment: the floor lights up from dark over two seconds on load, then breathes.
Pointer = lamp, click = ripple. Reduced motion: one still frame, colour swatches still work.
The loop pauses off screen and in background tabs.

## Tech extras

No libraries: the hero is ~250 lines of raw WebGL. A still frame of the shader is the server
render and the LCP image's backdrop.

## Decisions log

| Date       | Decision                                   | Why                                                             |
| ---------- | ------------------------------------------ | --------------------------------------------------------------- |
| 2026-12-06 | Glass foundry, not another tech company    | the "tiles lit from below" effect only makes sense as a product |
| 2026-12-06 | Write the shader, don't buy Spectral Tiles | Pro source is paid; an original one can be tuned to real glass  |
