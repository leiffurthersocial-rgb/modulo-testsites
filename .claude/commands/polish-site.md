---
description: QA / performance / motion polish pass on an existing site
argument-hint: <slug> [focus, e.g. "mobile nav" or "perf"]
---

Polish pass for `sites/$1`. Read `CLAUDE.md` and `sites/$1/SITE.md` first. Extra focus: $ARGUMENTS

Work on branch `site/$1` (create it from `main` if it doesn't exist). Fix as you go; log notable
changes in SITE.md → Decisions log.

## 1. Baseline

```bash
pnpm check:site $1
```

Open every screenshot in `apps/web/test-results/screens/{desktop,mobile}/$1*.png`. Write a short list
of visual issues before touching code. Go through the checklist in
`docs/research/anti-slop-design.md` section 7 and list every tell you find; fix all of them unless the
brief asked for it (then say so in SITE.md).

## 2. Responsive and layout

- Check widths 360, 390, 768, 1024, 1280, 1440, 1920 (Playwright `page.setViewportSize`).
- No horizontal overflow, no clipped text, no orphaned single words in headlines where avoidable.
- No layout shift: images have dimensions, fonts use `display: swap` with size-adjusted fallbacks
  (next/font does this), lazy content reserves space.

## 3. Accessibility

- Keyboard: Tab through every page. Logical order, visible focus, skip link works, no traps,
  menus close on Escape.
- Contrast: every text/background pair from `design/tokens.css` meets WCAG AA (4.5:1 body, 3:1 large).
- Semantics: one `<h1>`, ordered headings, landmarks, labelled form fields, `alt` on images
  (empty for decorative), `aria-hidden` on decorative SVG/CSS art.

## 4. Motion

- Every animation has a reduced-motion path (test with Playwright `reducedMotion: "reduce"`).
- Server HTML is the final readable state; nothing above the fold is hidden until JS runs.
- 60fps: animate only `transform`/`opacity`/`clip-path`/`filter`; no layout thrash in scroll handlers;
  GSAP ScrollTrigger / Lenis are cleaned up on unmount.
- Easing and timing match the motion concept in SITE.md.

## 5. Performance

- Lighthouse (mobile + desktop) on the landing page: Performance ≥ 90, LCP < 2.5s, CLS < 0.1.
- Heavy libraries load only where used (`next/dynamic` / `import()`); check the route's JS in the
  build output.
- Images: `next/image` with correct `sizes`; hero image `priority`; large media in
  `apps/web/public/s/$1/`.
- Fonts: only the weights/styles actually used; latin subset.

## 6. Honesty and hygiene

- `<DemoNote />` visible and styled to fit; `noindex` intact; forms use `mockSubmit()`.
- `design/sources.md` and `credits[]` complete; no real brand names, logos or people.
- No default-palette classes (`pnpm --filter @sites/$1 lint`), no unused deps, no console noise.

## 7. Finish

`pnpm check:site $1`, `pnpm build && pnpm screenshots $1`, `pnpm format`, commit
(`fix($1): …` / `perf($1): …`), push, PR. Reply with before/after notes and anything left open.
