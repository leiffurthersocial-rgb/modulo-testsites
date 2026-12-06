# Notes: making a demo site people ask "how did he do that" about

Written 2026-12-06 while rebuilding Tarrow and Kilnlight and starting a glass site. Read with
`anti-slop-design.md` (what not to do) and `react-bits-catalog.md` (what is available).

## What the impressive sites have in common

From browsing React Bits (free and Pro) and the Awwwards WebGL/scroll tags:

1. **The product is the special effect.** The effect is the thing the company sells, simulated:
   a machine cutting metal, light passing through glass, a day of sun filling a battery. Visitors
   are impressed by the effect and also learn what the company does from it. A generic aurora shows
   only the effect.
2. **It is live, not a video.** It reacts to the pointer, scroll or a control, and it runs on real
   numbers (a toolpath, a day simulation). People notice when touching it changes it.
3. **One stage, many details.** One full-bleed scene with careful lighting, shadows, materials and
   small physical touches (chips flying, grain, dust) beats five animated sections.
4. **Instruments around the stage.** Live readouts (coordinates, kW, time) next to the scene make
   it feel engineered rather than decorative, and give the "hard fact" the anti-slop rules ask for.
5. **Honest framing.** Say what the visitor is looking at ("simulated, 20× faster"). That reads as
   competent, not as a trick.
6. **Restraint everywhere else.** The rest of the page is quiet typography and real information,
   so the stage carries the wow.

## Tech patterns that get there

| Effect                     | How                                                                                                                                               |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Material being cut         | three.js heightfield (grid mesh), carved on the CPU along a toolpath; normals updated only in the dirty rows; metal via `RoomEnvironment` + PMREM |
| Light through glass tiles  | one fragment shader: ray–plane hit on a tilted floor, per-cell hash for jitter/height, glow = lights below × bevel/edge term, frost noise, fog    |
| A day in one scroll        | sticky stage, scroll progress → hour; everything (sky, sun, flows, battery) is a function of the hour, so scrubbing backwards just works          |
| Poster first, canvas later | the finished frame as a static image underneath; canvas fades in after the first frame, so LCP and CLS stay clean                                 |
| Pause when unseen          | IntersectionObserver + `visibilitychange` stop the rAF loop                                                                                       |
| Reduced motion             | render the end state once; keep pointer-free controls working                                                                                     |

## React Bits picks worth remembering

- **Pro (paid, no public source; ideas only, never copy):** Spectral Tiles ("frosted glass tiles lit
  from below by drifting light": colour, glow colour, grid, gap, thickness, bevel, scatter, height
  variance, angle 45°, tilt 44°, frost, grain, fog, ripple on click), Glass Tiles, ASCII Tiles,
  Prismatic Slats, Frame Scrub, Scroll Stories.
- **Free:** Glass Surface, Specular Button, Fluid Glass (glass); Scrub Field (drag a number like a
  DRO handwheel); Crosshair, Counter, SloshGauge (already used); Model Viewer (product 3D).

## Sources

- https://pro.reactbits.dev/docs/components/spectral-tiles (description and prop list read 2026-12-06)
- https://www.reactbits.dev/llms.txt (full free + Pro component index)
- https://www.awwwards.com/inspiration/intro-scroll-webgl-scene-casa-di-solare,
  https://www.awwwards.com/inspiration/dala-webgl-scroll-transition (WebGL scroll tags)
