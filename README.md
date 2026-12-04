# Modulo: Testsites

A portfolio of fully custom demo websites for **fictional** companies, plus the hub that presents them.
One repo, one Next.js app, one Vercel project, one domain:

| URL            | What                                          |
| -------------- | --------------------------------------------- |
| `/`            | the hub: index of all sites, filters, status  |
| `/work/<slug>` | case study for one site                       |
| `/s/<slug>/…`  | the site itself, a fully isolated environment |

Every site has its own `<html>`/`<body>`, metadata, fonts, design tokens, Tailwind build, components,
dependencies and motion stack. Nothing visual leaks between sites or between the hub and a site:
there is no top-level `app/layout.tsx`, each site is its own **root layout**, so moving between them
is a full page load. `apps/web/e2e/isolation.spec.ts` proves it on every PR.

## Quick start

```bash
corepack enable          # uses pnpm 10.28 from package.json
pnpm install
pnpm dev                 # http://localhost:3000
```

Requirements: Node 22.12+ (see `.nvmrc`), pnpm 10.

## Adding a site

```bash
pnpm new-site nordlicht-optics --name "Nordlicht Optics"
git switch -c site/nordlicht-optics
```

That copies `sites/_template` to `sites/nordlicht-optics` (package `@sites/nordlicht-optics`),
generates its route files under `apps/web/app/s/nordlicht-optics/`, registers it in the hub and
installs dependencies. It shows up at `/s/nordlicht-optics` and in the hub (as a draft).

With Claude Code, run `/new-site` with the brief (and a Figma link if there is one). The full workflow
is in [`.claude/commands/new-site.md`](.claude/commands/new-site.md): brief → SITE.md → Figma or
explorations → sourced components → build → `pnpm check:site` → PR. `/polish-site <slug>` runs a
QA/perf/motion pass.

## Scripts

| Command                         | What it does                                                                                                    |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `pnpm dev`                      | Next dev server (Turbopack) for the hub and every site                                                          |
| `pnpm build`                    | production build (`turbo run build`)                                                                            |
| `pnpm lint` / `pnpm typecheck`  | ESLint 9 flat config / `tsc` in every package                                                                   |
| `pnpm format` / `format:check`  | Prettier (+ Tailwind class sorting)                                                                             |
| `pnpm new-site <slug> [--name]` | scaffold a site                                                                                                 |
| `pnpm registry [--check]`       | manifests → `packages/registry/src/generated.ts`, route files, app deps                                         |
| `pnpm check:site <slug>`        | registry check, typecheck, lint, build, Playwright (routes, console, noindex, demo note, overflow, screenshots) |
| `pnpm screenshots [slug…]`      | hub thumbnails → `apps/web/public/thumbs/` (run after `pnpm build`)                                             |
| `pnpm test:e2e`                 | all Playwright tests (needs `pnpm build`)                                                                       |

## Structure

```
apps/web/                    the only deployed app (routing shell)
  app/(hub)/                 hub root layout + pages (re-export @modulo/hub)
  app/s/<slug>/              one root layout per site + thin page files (generated)
  app/global-not-found.tsx   404 for unknown URLs
  proxy.ts                   hides drafts on production; optional subdomain rewrites
  e2e/                       smoke + isolation tests
packages/
  core/                      unstyled shared helpers (manifest types, SEO, DemoNote, mockSubmit, hooks)
  registry/                  generated, typed list of site manifests
  hub/                       the hub's UI, styles and fonts
  config/                    tsconfig, ESLint, ambient types
sites/
  _template/                 copied by new-site
  <slug>/                    @sites/<slug>: site.config.ts, SITE.md, styles.css, design/, src/, assets/
scripts/                     new-site, registry, screenshot, check-site, check-tokens
```

### Why it's built this way

- **Multiple root layouts** (Next docs: "navigating across multiple root layouts will cause a full
  page load") isolate CSS, fonts and JS per site with no runtime tricks.
- **`app/s/<slug>/`** (no route group needed): a layout with no layout above it is already a root
  layout. The hub uses the `(hub)` group because it owns `/`.
- **One Tailwind entry per site** with `source(none)` + `@source "./src"`: each site's CSS only
  contains its own classes. Tokens are scoped to `[data-site="<slug>"]` and Tailwind's default palette
  is removed, so a site can only use its own colors (`check-tokens` enforces it).
- **Generated thin routes**: the site package stays the source of truth; `pnpm registry` keeps
  `apps/web` in sync and CI checks it.
- **Static registry**: manifests are compiled into a TS file; nothing reads the filesystem at runtime.
- **Pinned TS 6 / ESLint 9**: TypeScript 7 and ESLint 10 are out, but `typescript-eslint` /
  `eslint-config-next`'s plugins don't support them yet. Bump when they do.

## Draft, WIP, live

`status` in `site.config.ts`:

- `draft`: visible locally and on preview deployments; **hidden on production** (not in the hub,
  `/s/<slug>` returns 404 via `proxy.ts`).
- `wip` / `live`: visible everywhere, with a badge in the hub.

## Demo honesty

All companies are fictional. Each site shows a "Fictional demo — Modulo: Testsites" note; `/s/*` is
`noindex` (metadata + `X-Robots-Tag` + robots.txt); forms use `mockSubmit()` and send nothing;
no real payments or logins; every external asset is logged in `sites/<slug>/design/sources.md`.

## Deploying on Vercel (one-time setup)

1. **Import** the GitHub repo in Vercel → _Add New… → Project_.
2. **Root Directory**: `apps/web`. Leave _Include files outside the root directory in the Build Step_
   enabled (the app imports `sites/*` and `packages/*`).
3. **Framework preset**: Next.js. **Install / Build / Output** commands: leave the defaults. Vercel
   detects pnpm from `pnpm-lock.yaml` + `packageManager` and installs the whole workspace from the
   repo root; `next build` compiles the workspace packages itself (they ship TypeScript source).
4. **Node.js version** (_Settings → Build and Deployment_): 22.x.
5. **Environment variables** (_Settings → Environment Variables_):
   - `SITE_URL` = your production URL (e.g. `https://testsites.example.com`), Production only.
     Used for absolute URLs in metadata.
   - `VERCEL_ENV` is set by Vercel automatically: it hides drafts on production.
   - Optional: `SITES_ROOT_DOMAIN` = `example.com` to serve `<slug>.example.com` (also add the wildcard
     domain `*.example.com` under _Domains_; needs a domain on Vercel nameservers).
6. **Git**: production branch `main`. Every PR gets a preview deployment; that's the review link.
7. Optional, _Settings → Git → Ignored Build Step_: `npx turbo-ignore --fallback=HEAD^1` to skip
   deploys for docs-only commits.
8. **Domain**: add it under _Settings → Domains_.

## CI

`.github/workflows/ci.yml` runs on every PR and on `main`: install → Prettier → `registry --check` →
typecheck + lint (`turbo --affected`) → build → Playwright (hub + only the changed sites + the
isolation test; changes outside `sites/` test everything). The HTML report is uploaded on failure.

## Running Playwright in a container with a preinstalled Chromium

```bash
export PLAYWRIGHT_CHROMIUM_EXECUTABLE=/opt/pw-browsers/chromium
pnpm build && pnpm test:e2e
```
