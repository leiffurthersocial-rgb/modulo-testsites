# Element library

Elements the owner has picked for use in sites. When building or polishing a site, check this list
first and suggest an element where it fits the brief.

Source code for saved elements lives in `docs/elements/<name>/`.

## Getting React Bits code

The owner can send just the usage snippet or a reactbits.dev link: that's enough. reactbits.dev itself
is blocked from cloud containers, but the source is on GitHub and raw GitHub files load:

```
https://raw.githubusercontent.com/DavidHDev/react-bits/main/src/ts-tailwind/<Category>/<Name>/<Name>.tsx
```

A link maps to that path: `reactbits.dev/text-animations/masked-heading` → `TextAnimations/MaskedHeading`,
`reactbits.dev/backgrounds/soft-aurora` → `Backgrounds/SoftAurora`. Other categories: `Animations`,
`Components`. Use `ts-tailwind` (or `ts-default` if there is no Tailwind variant). Download into a
scratch folder, read it (no network calls, no `eval`, sane reduced-motion handling), list its imports,
then save it under `docs/elements/<name>/` and add an entry below.

License: **MIT + Commons Clause** (David Haz). Fine to use in sites; the component itself may not be
resold.

## Using one in a site

1. Copy the saved code from `docs/elements/<name>/` (never reconstruct it from memory; if it isn't
   saved, fetch it as above or ask the owner to paste it).
2. Put it in `sites/<slug>/src/motion/` (animated/WebGL) or `src/components/`, as TypeScript.
3. Re-theme it with the site's tokens; add its dependencies to the site's own `package.json`.
4. Load heavy ones (WebGL, canvas) with `next/dynamic` from a client component, add a
   `prefers-reduced-motion` fallback (static frame or CSS gradient), and keep SSR markup readable.
5. Log it in `design/sources.md` and `credits[]` (URL, author, license, what changed).

Status: **saved** = code is in this repo · **usage only** = only the usage snippet is saved.

---

## 1. SoftAurora

- **Kind:** animated WebGL background (soft aurora bands, follows the mouse)
- **Demo page:** https://reactbits.dev/backgrounds/soft-aurora
- **Source:** React Bits → Backgrounds → Soft Aurora ·
  https://github.com/DavidHDev/react-bits/blob/main/src/ts-tailwind/Backgrounds/SoftAurora/SoftAurora.tsx
- **License:** MIT + Commons Clause
- **Status:** saved → `docs/elements/soft-aurora/SoftAurora.tsx` (fetched 2026-12-06)
- **Dependencies:** none (React + raw WebGL). Client component (`'use client'`).
- **Reduced motion:** built in (skips the intro, slows to 35%, no click pulses).
- **Good for:** dark or light hero backgrounds; a WebGL alternative to Kilnlight's CSS aurora.
- **Extra props not in the snippet:** `noiseFrequency`, `noiseAmplitude`, `octaveDecay`, `layerOffset`,
  `colorSpeed`, `spectrum`, `tilt`, `clickPulse`, `intro`, `lightMode`, `opacity`, `className`, `style`.

Usage as given:

```tsx
import SoftAurora from "./SoftAurora";

<div style={{ width: "100%", height: "600px", position: "relative" }}>
  <SoftAurora
    speed={0.6}
    scale={1.5}
    brightness={1}
    color1="#f7f7f7"
    color2="#e100ff"
    bandHeight={0.5}
    bandSpread={1}
    enableMouseInteraction
    mouseInfluence={0.25}
  />
</div>;
```

| Prop                     | Value given | Notes                                  |
| ------------------------ | ----------- | -------------------------------------- |
| `speed`                  | `0.6`       | animation speed                        |
| `scale`                  | `1.5`       | size of the aurora pattern             |
| `brightness`             | `1`         | overall intensity                      |
| `color1`                 | `#f7f7f7`   | first band color: map to a site token  |
| `color2`                 | `#e100ff`   | second band color: map to a site token |
| `bandHeight`             | `0.5`       | height of the light bands              |
| `bandSpread`             | `1`         | how far the bands spread               |
| `enableMouseInteraction` | `true`      | bands follow the cursor                |
| `mouseInfluence`         | `0.25`      | strength of the mouse effect           |

Notes: the parent needs a size and `position: relative`. In a site, load it with `next/dynamic` and
keep a CSS gradient in the same colors behind it as the server-rendered / no-WebGL fallback.

---

## 2. MaskedHeading

- **Kind:** big heading whose letters are a window onto a video or image (parallax, spotlight, outline,
  reveal animation)
- **Demo page:** https://reactbits.dev/text-animations/masked-heading
- **Source:** React Bits → Text Animations → Masked Heading ·
  https://github.com/DavidHDev/react-bits/blob/main/src/ts-tailwind/TextAnimations/MaskedHeading/MaskedHeading.tsx
- **License:** MIT + Commons Clause
- **Status:** saved → `docs/elements/masked-heading/MaskedHeading.tsx` (fetched 2026-12-06)
- **Dependencies:** `gsap` (add to the site's own `package.json`). Client component.
- **Reduced motion:** built in (no reveal animation, video paused).
- **Good for:** editorial / film / travel / fashion sites; a section title over footage.
- **Media:** needs a video or image the site may legally use (stock with a license, or generated),
  plus a poster image. Put large files in `apps/web/public/s/<slug>/` and log them in `sources.md`.
- **Added:** 2026-12-06

Usage as given:

```tsx
import MaskedHeading from "./MaskedHeading";

<MaskedHeading
  text="Shot on location"
  mediaType="video"
  src="/reel.mp4"
  poster="/reel-poster.jpg"
  fillScale={1.3}
  parallax={34}
  reveal="scale"
  trigger="view"
  spotlight
  spotlightRadius={180}
  outline
/>;
```

| Prop              | Value given          | Notes                                                     |
| ----------------- | -------------------- | --------------------------------------------------------- |
| `text`            | `"Shot on location"` | the heading text (put it in `src/content/`)               |
| `mediaType`       | `"video"`            | `"image"` or `"video"`                                    |
| `src`             | `"/reel.mp4"`        | media shown through the letters; in a site: `/s/<slug>/…` |
| `poster`          | `"/reel-poster.jpg"` | still frame before the video loads                        |
| `fillScale`       | `1.3`                | zoom of the media inside the letters                      |
| `parallax`        | `34`                 | parallax strength while scrolling                         |
| `reveal`          | `"scale"`            | `rise` · `scale` · `blur` · `wipe` · `fade` · `none`      |
| `trigger`         | `"view"`             | `view` (on scroll into view) · `mount` · `hover`          |
| `spotlight`       | `true`               | cursor spotlight on the media                             |
| `spotlightRadius` | `180`                | spotlight size in px                                      |
| `outline`         | `true`               | outlined letters; also `outlineColor`, `outlineWidth`     |

Notes: make sure the page still has exactly one `<h1>`; check the element the component renders and
set its tag/props accordingly.

---

## 3. Grainient

- **Kind:** animated WebGL gradient with film grain (linear or radial, silky flow, stirs with the
  mouse, optional click swirl)
- **Demo page:** https://reactbits.dev/backgrounds/grainient
- **Source:** React Bits → Backgrounds → Grainient ·
  https://github.com/DavidHDev/react-bits/blob/main/src/ts-tailwind/Backgrounds/Grainient/Grainient.tsx
- **License:** MIT + Commons Clause
- **Status:** saved → `docs/elements/grainient/Grainient.tsx` (fetched 2026-12-06)
- **Dependencies:** none (React + raw WebGL). Client component.
- **Reduced motion:** built in (no intro, frozen gradient and grain, no stirring).
- **Good for:** hero backgrounds, section dividers and cards that need soft color with texture;
  pairs well with editorial or product sites. Colors come from the site's tokens.
- **Added:** 2026-12-06 (link only; no snippet given)

Minimal usage:

```tsx
import Grainient from "./Grainient";

<div style={{ width: "100%", height: "600px", position: "relative" }}>
  <Grainient colors={["#f8d3a3", "#f0743e", "#b8322a"]} />
</div>;
```

| Prop                                    | Default            | Notes                                            |
| --------------------------------------- | ------------------ | ------------------------------------------------ |
| `colors`                                | built-in palette   | array of hex colors: map to site tokens          |
| `type`                                  | `"linear"`         | `"linear"` or `"radial"`                         |
| `angle`                                 | `55`               | gradient angle (linear)                          |
| `bands`                                 | `1`                | number of color bands                            |
| `speed` / `flow`                        | `1` / `0.8`        | animation speed / how much the colors flow       |
| `scale` / `softness` / `silk`           | `1` / `1` / `0.35` | pattern size, edge softness, silky sheen         |
| `grainAmount` / `grainSize`             | `0.08` / `1.2`     | film-grain strength and size                     |
| `grainAnimated`                         | `true`             | grain flickers (24 fps)                          |
| `contrast` / `saturation` / `variation` | `1` / `1` / `0`    | color tuning                                     |
| `interactive` / `stir`                  | `true` / `1`       | the mouse stirs the colors, and how strongly     |
| `clickSwirl`                            | `true`             | click makes a swirl                              |
| `intro`                                 | `true`             | fade-in animation on load                        |
| `lightMode`                             | `false`            | tuning for light backgrounds                     |
| `dpr`                                   | device             | render resolution cap (lower it for performance) |

Notes: the parent needs a size and `position: relative`. In a site, load it with `next/dynamic`, keep
a CSS gradient in the same colors behind it as the fallback, and consider `interactive={false}` on
touch devices.

## 4. TechText

- **Kind:** canvas text effect: a headline drawn with technical construction marks (dashed
  outlines, metric guides, labels, floating specks) that reveal around the cursor; letters can be
  dragged and bounce back. Optional intro (`type`, `assemble`, `metrics`).
- **Demo page:** https://reactbits.dev/text-animations/tech-text
- **Source:** React Bits → TextAnimations → TechText ·
  https://github.com/DavidHDev/react-bits/blob/main/src/ts-tailwind/TextAnimations/TechText/TechText.tsx
- **License:** MIT + Commons Clause
- **Status:** saved → `docs/elements/tech-text/TechText.tsx` (fetched 2026-12-06). Used in `tarrow` (hero tolerance figure).
- **Dependencies:** none (React + 2D canvas). Client component.
- **Reduced motion:** built in (no intro, no idle sweep, no click kick). The text still renders.
- **Good for:** one hero word or a short name on an engineering, architecture, type or tooling
  site. It is a single expressive moment: don't use it for body headings.
- **Added:** 2026-12-06 (link only)

Minimal usage:

```tsx
import TechText from "./TechText";

<div style={{ width: "100%", height: "320px", position: "relative" }}>
  <TechText text="Tolerance" fontFamily="var(--nf-display)" color="#1b1b18" accentColor="#c2410c" />
</div>;
```

| Prop                              | Default                   | Notes                                                            |
| --------------------------------- | ------------------------- | ---------------------------------------------------------------- |
| `text`                            | `"React Bits"`            | the word(s) to draw                                              |
| `fontFamily` / `fontWeight`       | `""` / `600`              | pass the site's `var(--nf-*)` font                               |
| `fontSize` / `letterSpacing`      | `150` / `-0.05`           | px / em                                                          |
| `color` / `accentColor`           | `currentColor`            | text and construction-mark colors: map to tokens                 |
| `align`                           | `"center"`                | `left` · `center` · `right`                                      |
| `reveal`                          | `"letter"`                | `area` · `letter` · `off`: how marks show near the mouse         |
| `reach` / `softness`              | `200` / `0.7`             | reveal radius and edge softness                                  |
| `lineStyle`                       | `"dashed"`                | `dashed` or `solid`; also `dashLength`, `dashGap`, `strokeWidth` |
| `specks`                          | `15`                      | number of floating specks                                        |
| `labels` / `guides` / `selection` | `true` / `false` / `true` | metric labels, baseline guides, selection box                    |
| `draggable` / `bounce`            | `true` / `0.4`            | letters can be dragged; spring back strength                     |
| `sweep` / `speed`                 | `true` / `1`              | idle sweep when the mouse is away                                |
| `clickKick`                       | `true`                    | click nudges letters                                             |
| `intro` / `introDuration`         | `"none"` / `2`            | `none` · `type` · `assemble` · `metrics`; seconds                |

Notes: the parent needs a size. Render the same word as a real, visually hidden `<h1>`/`<span>`
for screen readers and SEO (the canvas has no text), and keep a static styled fallback for the
server render so there is no layout shift.

## 5. ParticleText

- **Kind:** canvas text made of particles that gather into the word (intro `gather`, `rain`,
  `spiral` or `scan`), drift slightly, move away from the pointer and burst on click.
- **Demo page:** https://reactbits.dev/text-animations/particle-text
- **Source:** React Bits → TextAnimations → ParticleText ·
  https://github.com/DavidHDev/react-bits/blob/main/src/ts-tailwind/TextAnimations/ParticleText/ParticleText.tsx
- **License:** MIT + Commons Clause
- **Status:** saved → `docs/elements/particle-text/ParticleText.tsx` (fetched 2026-12-06)
- **Dependencies:** none (React + 2D canvas). Client component.
- **Reduced motion:** built in (no scatter, no stagger: the word appears in place).
- **Good for:** a single short word in a hero or a closing section, on sites about sensing,
  sound, light, data or anything granular. One per page at most.
- **Added:** 2026-12-06 (link only)

Minimal usage:

```tsx
import ParticleText from "./ParticleText";

<div style={{ width: "100%", height: "280px" }}>
  <ParticleText text="Signal" color="#e8e4da" highlightColor="#f0743e" intro="scan" />
</div>;
```

| Prop                                     | Default                                     | Notes                                         |
| ---------------------------------------- | ------------------------------------------- | --------------------------------------------- |
| `text`                                   | `"React Bits"`                              | keep it short (one word is best)              |
| `particleSize` / `density`               | `2` / `4`                                   | dot size; lower density = more particles      |
| `shape`                                  | `"circle"`                                  | `circle` · `square` · `line`                  |
| `color` / `highlightColor`               | `currentColor` / `#ff5a36`                  | map both to site tokens                       |
| `highlightMode`                          | `"motion"`                                  | `motion` (moving dots light up) or `gradient` |
| `intro`                                  | `"gather"`                                  | `gather` · `rain` · `spiral` · `scan`         |
| `scatter` / `gatherDuration` / `stagger` | `180` / `1600` / `420`                      | start spread (px), ms, ms                     |
| `trigger`                                | `"mount"`                                   | `mount` · `hover` · `click`                   |
| `pointerRepel` / `repelRadius`           | `40` / `120`                                | how far dots move away from the pointer       |
| `clickBurst` / `burstStrength`           | `true` / `1`                                | click scatters the dots                       |
| `idleDrift`                              | `0.7`                                       | small idle movement                           |
| `fontSize` / `fontWeight` / `fontFamily` | `clamp(3rem,12vw,8rem)` / `800` / `inherit` | text metrics                                  |
| `glow`                                   | `true`                                      | soft glow on dots                             |

Notes: like TechText, the canvas has no real text, so pair it with a visually hidden heading. Load
with `next/dynamic` so it doesn't block LCP.
