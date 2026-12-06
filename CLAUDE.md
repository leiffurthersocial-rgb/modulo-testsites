# Modulo: Testsites — rules for agents

One repo, one Next.js app (`apps/web`), one Vercel project. The hub is at `/`; each fictional
company's site is at `/s/<slug>` and is a **fully separate environment**. Read this file before
changing anything.

## Versions (pinned on purpose)

Next 16.5 (App Router, Turbopack), React 19.3, Tailwind 4.3, TypeScript **6.0** (not 7: typescript-eslint
and eslint-config-next don't support it yet), ESLint **9** (eslint-config-next's plugins don't support
10 yet), pnpm 10, Turborepo 2.11, Playwright 1.65. Shared versions live in the `catalog:` in
`pnpm-workspace.yaml`; use `"catalog:"` in package.json for those.

**This is Next 16, not the Next you remember.** `middleware.ts` is `proxy.ts`, `next lint` is gone,
`params` are async, Turbopack is the default. The docs for the installed version ship with the
package: read `node_modules/next/dist/docs/` (under `apps/web`) before using a Next API you are unsure of.

## Layout

```
apps/web/app/
  (hub)/layout.tsx          root layout #1 → re-exports @modulo/hub/layout
  (hub)/page.tsx, work/[slug]/page.tsx
  s/<slug>/layout.tsx       root layout per site → re-exports @sites/<slug>/layout   (generated)
  s/<slug>/**/page.tsx      thin re-exports of @sites/<slug>/pages/*                 (generated)
  global-not-found.tsx      404 for unmatched URLs (own tiny CSS; no shared layout exists)
  proxy.ts                  hides draft sites on production; optional subdomain rewrites
packages/core      unstyled helpers only: manifest types, SEO, DemoNote, mockSubmit, hooks
packages/registry  generated typed list of manifests (never read the filesystem at runtime)
packages/hub       the hub's components, styles, fonts
packages/config    tsconfig, eslint (flat), ambient types
sites/<slug>       @sites/<slug>: everything the site is
sites/_template    copied by `pnpm new-site`
scripts/           new-site, registry, screenshot, check-site, check-tokens
```

There is **no `app/layout.tsx`**. Every site and the hub has its own root layout, so moving between
them is a full page load and no CSS, font or JS state carries over. Do not add a top-level layout.

## Isolation rules (hard)

1. A site never imports from another site or from the hub (ESLint enforces `@sites/*`).
   Shared code goes in `packages/core` and must be **unstyled**.
2. Each site has exactly one Tailwind entry, `sites/<slug>/styles.css`:
   `@import "tailwindcss" source(none); @source "./src";` plus its own `@theme`. It removes Tailwind's
   default palette and fonts (`--color-*: initial; --font-*: initial`), so `text-white`, `bg-slate-900`
   etc. **render nothing**. Use the site's tokens; `node ../../scripts/check-tokens.mjs src` (part of
   `lint`) fails on default palette classes. Add a token if you need a color.
3. Tokens live in `design/tokens.css` under `[data-site="<slug>"]`, never `:root`. `@theme inline`
   maps them to utilities. `<html data-site="<slug>">` is set by the site's layout.
4. Fonts: `next/font/local` in `src/fonts.ts`, files in `assets/fonts/` (no network at build). Expose
   as `--nf-*` variables; give each font const a site-unique name (it becomes the font-family name).
5. Heavy libraries (3D, GSAP, Lenis, Lottie, Rive) are site dependencies, imported with
   `next/dynamic` or `import()` from a client component, so they load only on that site's routes.
6. Large media (> ~300 KB, video, 3D models) goes in `apps/web/public/s/<slug>/`; small images are
   statically imported from `sites/<slug>/assets/`.
7. Links inside a site use `next/link` + `href()` from `src/lib/routes.ts`. Links that leave the site
   (to the hub or another site) are plain `<a>`: different root layout.

## Generated files: don't hand-edit

- `packages/registry/src/generated.ts`, `apps/web/app/s/**` (files starting with `// @generated`),
  and the `@sites/*` entries in `apps/web/package.json` all come from `pnpm registry`.
- Add a page: add it to `pages[]` in `site.config.ts`, create `src/pages/<module>.tsx` (default export,
  optional `metadata` / `generateMetadata` / `generateStaticParams`), run `pnpm registry`.
- To customise a generated route file, delete its `@generated` line; the script then leaves it alone.
- CI runs `pnpm registry --check`.

## Demo honesty (non-negotiable)

- Every company, product, person and logo is invented. No real brand names, trademarks, real people's
  names or photos. If a name turns out to be a real company, rename it.
- Every site renders `<DemoNote />` from `@modulo/core` (styled to fit). Never remove it.
- `/s/*` is noindex (metadata, `X-Robots-Tag` header, robots.txt). Don't change that.
- Forms use `mockSubmit()`. No real network calls with user data, no real payments, no real auth.
- Every external asset or snippet gets a row in `design/sources.md` (URL, author, license, changes),
  and fonts/libraries also go in `credits[]` in the manifest.

## Quality bar for every site

360–1920px with no horizontal overflow and no layout shift; every animation respects
`prefers-reduced-motion` (`useReducedMotion` from `@modulo/core/client`, or CSS media query); keyboard
navigable with visible focus; WCAG AA contrast; one `<h1>` per page; no console errors or hydration
warnings; Lighthouse Performance ≥ 90 on landing pages, LCP < 2.5s, CLS < 0.1.

## Commands

```bash
pnpm dev                       # hub + all sites on :3000
pnpm new-site <slug> --name "Name"
pnpm registry                  # regenerate registry + route files (after editing site.config.ts)
pnpm check:site <slug>         # registry, typecheck, lint, build, Playwright + screenshots
pnpm screenshots [slug]        # hub thumbnails (needs `pnpm build`)
pnpm build && pnpm test:e2e    # full e2e, incl. the isolation (leak) test
```

In a cloud container with a preinstalled browser, set
`PLAYWRIGHT_CHROMIUM_EXECUTABLE=/opt/pw-browsers/chromium` for Playwright and screenshots.

## Proof sites

`tarrow` (light, Archivo) and `kilnlight` (dark, Hanken Grotesk) are the fixtures for
`e2e/isolation.spec.ts` (their bg color, font name and Kilnlight's "Pricing" nav link are hardcoded
there). Keep them non-draft; if you change their tokens or fonts, update the test.

## Git

Branch per site: `site/<slug>`. Conventional Commits (`feat(kilnlight): pricing page`,
`fix(hub): …`, `chore(registry): …`). One PR per site; the Vercel preview is the review link.

## Design: don't ship slop

Read `docs/research/anti-slop-design.md` before designing or polishing a site. The short version:

- Plan first in `SITE.md` (4–6 hex colors with roles, typefaces, an ASCII wireframe, the one bold
  move), then check the plan against the default looks and change what you would pick for any page.
- No purple/indigo gradients, no gradient or single-accented headline words, no Inter/Geist by reflex,
  no pill badge over the h1, no identical icon-chip cards, no ALL-CAPS eyebrows or `A · B · C`
  chrome, no decorative 01/02/03, no fade-up on every section.
- The h1 names the category; the first screen has a hard fact; buttons are a verb + object.
- No invented proof: no star ratings, review counts, user counts, testimonials or client logos.
- One orchestrated motion moment. Spend boldness in one place. Screenshot, critique, fix.
- When the user's brief asks for a look on that list, the brief wins.

## Element library

`docs/elements.md` lists elements the owner has picked (backgrounds, buttons, effects). Check it
when building or polishing a site, and suggest one where it fits. The whole React Bits catalog is in
`docs/research/react-bits-catalog.md`: pick by subject (a board for trains, water for a pool), not by
what looks impressive. Vendored React Bits code goes unchanged in `sites/<slug>/src/vendor/react-bits/`
with the `@ts-nocheck` header described in `docs/elements.md`; lint, Prettier and check-tokens skip it.

## Workflows

- `/new-site`: `.claude/commands/new-site.md`
- `/polish-site`: `.claude/commands/polish-site.md`
