---
description: Build a new fictional-company site from a brief (scaffold → design → build → verify → PR)
argument-hint: <slug> + brief (and optionally a Figma link)
---

You are building a new site for Modulo: Testsites. Read `CLAUDE.md` first; its isolation and
demo-honesty rules are hard rules. Brief and arguments: $ARGUMENTS

Work through the steps in order. Log every decision in `SITE.md` → Decisions log.

## 1. Scaffold

```bash
git switch main && git pull
pnpm new-site <slug> --name "<Company Name>"
git switch -c site/<slug>
```

If no slug was given, derive a short kebab-case one from the company name. Check it doesn't collide
with a real company's name or domain; if it might, pick another.

## 2. Brief → SITE.md

Paste the brief verbatim, then fill in: company, audience, page map (path, purpose, sections per
page), tone of voice, art direction (palette, type, grid, imagery), motion concept (what moves, why,
which library, reduced-motion fallback), tech extras.

If something important is missing (e.g. number of pages, the mood, a must-have feature), ask the user
**at most 3 questions in one message**. Otherwise decide, and log the decision.

Then update `site.config.ts`: name, tagline, industry, tags, stack, accent, languages, `pages[]`
(use `status: "wip"` while building), credits, concept.

## 3. Figma (when the user gives a link)

Use the Figma MCP server:

1. Parse the URL (`/design/:fileKey/…?node-id=1-2` → nodeId `1:2`), then `create_session` with the fileKey.
2. Load the `/figma-design-to-code` skill (mandatory before `get_design_context`).
3. `get_metadata` for the page/frame list; `get_variable_defs` for variables; `get_screenshot` of each
   key frame → save to `design/explorations/figma-<frame>.png`; `get_design_context` per frame/section.
4. Turn variables into `design/tokens.css` (`--site-*` under `[data-site="<slug>"]`) and map them in
   `styles.css` (`@theme inline`). Keep Figma names in a comment next to each token.
5. List the components (name, variants, states) in `SITE.md`.
6. The Figma screenshots are the **visual target**. `get_design_context` output is a reference to
   adapt to this repo's tokens and structure, not code to paste.
7. Fonts: if Figma uses a font we can't legally self-host, pick the closest OFL font and log it.

If the Figma MCP tools are missing or unauthenticated, tell the user and continue without Figma.

## 4. Explore (no Figma, or the user asks for options)

Make **2–3 distinct directions** into `design/explorations/` and let the user pick before building:

- Superdesign (if installed), or
- Figma MCP to generate frames in a new file (`create_new_file` → `use_figma` / design generation;
  load `/figma-use` and `/figma-generate-design` first), or
- quick static HTML mockups (one file per direction) screenshotted with Playwright.

Each direction: name, palette, type pairing, one hero mock, one-line motion idea. Then stop and ask
which one (or which mix). Log the choice.

## 5. Source components and motion

First check `docs/elements.md`: the owner's own picks. Prefer those where they fit the brief.

Allowed sources (check the license of **each** piece before using it):

| Source                                | How                                                                                                                                                                                                                                                                                                                                                                                    | Notes                                                                                                                                                                                                  |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **React Bits** (reactbits.dev)        | Name the exact component + variant (TypeScript + Tailwind). Install with the registry if reachable, e.g. `pnpm dlx shadcn@latest add "https://reactbits.dev/r/<Component>-TS-TW"` (check the exact command on the component's page), from inside `sites/<slug>`. **If the site can't be fetched, ask the user: "Please paste React Bits → <Category> → <Component> (TS + Tailwind)".** | License has been MIT + Commons Clause: fine to use in sites, not to resell the component itself. Confirm on the site. Note its deps (motion, gsap, ogl, three…) and add them to the site package only. |
| **Uiverse.io**                        | Port to React (TSX), re-theme with the site's tokens                                                                                                                                                                                                                                                                                                                                   | MIT. Log the author.                                                                                                                                                                                   |
| **shadcn/ui**                         | `pnpm dlx shadcn@latest init` / `add` inside `sites/<slug>` (aliases → `src/components/ui`)                                                                                                                                                                                                                                                                                            | MIT. Re-theme via tokens.                                                                                                                                                                              |
| Aceternity UI, Magic UI, 21st.dev     | Copy/registry                                                                                                                                                                                                                                                                                                                                                                          | Check each license (some have pro/paid tiers: never use paid code).                                                                                                                                    |
| Motion / GSAP examples, Codrops demos | Recreate                                                                                                                                                                                                                                                                                                                                                                               | Read the license; Codrops demos often MIT.                                                                                                                                                             |
| **60fps.design**                      | Reference only                                                                                                                                                                                                                                                                                                                                                                         | Study the idea; **recreate from scratch**; never copy assets.                                                                                                                                          |

Rules:

- Never clone whole sites, paid templates or brand assets.
- Every external piece → a row in `design/sources.md` (URL, author, license, what changed) and, for
  visible credits, `credits[]` in `site.config.ts`.
- If any source page can't be fetched, ask the user to paste the code or a screen recording.
  Don't reconstruct third-party code from memory.
- Re-theme everything: no hard-coded colors, only tokens.

## 6. Build (in this order)

1. **Tokens**: `design/tokens.css`, `styles.css` `@theme inline`, fonts in `assets/fonts` + `src/fonts.ts`
   (unique const names, `--nf-*` variables). Images: licensed stock, generated, or Figma assets with a
   known license, logged in `sources.md`.
2. **Primitives**: `src/components/` (buttons, links, inputs, cards).
3. **Sections**: `src/sections/` (header, footer with `<DemoNote />`, heroes, grids…).
4. **Pages**: `src/pages/<module>.tsx` + `pages[]` in the manifest → `pnpm registry`.
5. **Motion layer**: `src/motion/`. Client components, lazy-loaded; every animation has a
   reduced-motion path; SSR markup must be the final, readable state (no hidden-until-JS content above
   the fold).

Content lives in `src/content/` (typed, `as const`), never hard-coded in components.
Forms use `mockSubmit()`. Use `pnpm dev` and check `/s/<slug>` as you go.

## 7. Quality bar

Responsive 360–1920px, no layout shift on load; `prefers-reduced-motion` respected everywhere;
keyboard navigable with visible focus; WCAG AA contrast; one `<h1>` per page; no console errors or
hydration warnings; Lighthouse ≥ 90 Performance on landing pages, LCP < 2.5s, CLS < 0.1.

## 8. Verify

```bash
pnpm check:site <slug>
```

Then **look at** the screenshots in `apps/web/test-results/screens/{desktop,mobile}/` (open them).
If there's a Figma file, compare them side by side with the Figma screenshots, list the gaps, fix them,
re-run. Run Lighthouse on the landing page if available (`npx lighthouse <url> --preset=desktop` and
mobile; Chrome at `/opt/pw-browsers/chromium` in cloud containers).

## 9. Ship

1. Set `status: "live"` (or keep `"wip"` if the user wants another round), then
   `pnpm build && pnpm screenshots <slug>` (updates thumbnails + registry).
2. `pnpm format && pnpm registry --check`.
3. Commit with Conventional Commits (`feat(<slug>): …`), push `site/<slug>`, open a PR (use the repo's
   PR template if there is one).
4. Reply with: the Vercel preview URL (from the PR's Vercel comment/check), what you built (pages,
   sections, motion), open questions, and a summary of `design/sources.md`.
