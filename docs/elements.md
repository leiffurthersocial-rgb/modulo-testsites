# Element library

Elements the owner has picked for use in sites. When building or polishing a site, check this list
first and suggest an element where it fits the brief.

How to use one in a site:

1. Get the component's code (if it isn't saved below, ask the owner to paste it, or install it from
   the source if the source is reachable). Never reconstruct it from memory.
2. Put it in `sites/<slug>/src/motion/` (animated/WebGL) or `src/components/`, as TypeScript.
3. Re-theme it with the site's tokens; add its dependencies to the site's own `package.json`.
4. Load heavy ones (WebGL, canvas) with `next/dynamic` from a client component, add a
   `prefers-reduced-motion` fallback (static frame or CSS gradient), and keep SSR markup readable.
5. Log it in `design/sources.md` and `credits[]` (URL, author, license, what changed).

Status: **saved** = code is in this repo · **usage only** = only the usage snippet is saved.

---

## 1. SoftAurora

- **Kind:** animated background (aurora bands, reacts to the mouse)
- **Source:** most likely React Bits → Backgrounds → Soft Aurora (https://reactbits.dev). Confirm
  and check its license and dependencies before use.
- **Status:** usage only. Component code not saved yet (`./SoftAurora`).
- **Good for:** dark or light hero backgrounds; a WebGL alternative to Kilnlight's CSS aurora.
- **Added:** 2026-12-06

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

Notes: the parent needs a size and `position: relative`. Under reduced motion, set `speed` to 0 or
render a static gradient in the same colors, and turn mouse interaction off on touch devices.
