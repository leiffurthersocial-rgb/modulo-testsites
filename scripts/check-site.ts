/**
 * pnpm check:site <slug> [--skip-build]
 *
 * One command to verify a site before it ships:
 *   1. registry is in sync     4. production build (whole app: one deploy)
 *   2. typecheck (site + web)  5. Playwright: hub + this site, every route 200,
 *   3. lint (site + web)          no console errors, noindex, demo note, no overflow,
 *                                  desktop + mobile full-page screenshots, isolation test
 */
import { execSync } from "node:child_process";
import { parseArgs } from "node:util";
import path from "node:path";
import { ROOT, WEB_DIR, loadManifest, log } from "./lib.ts";

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: { "skip-build": { type: "boolean" } },
});
const slug = positionals[0];
if (!slug) {
  console.error("Usage: pnpm check:site <slug> [--skip-build]");
  process.exit(1);
}
const site = await loadManifest(slug);

const env = { ...process.env, TURBO_TELEMETRY_DISABLED: "1", NEXT_TELEMETRY_DISABLED: "1" };
const step = (title: string, cmd: string, cwd = ROOT, extra: Record<string, string> = {}) => {
  log(title);
  execSync(cmd, { cwd, stdio: "inherit", env: { ...env, ...extra } });
};

step("registry in sync", "pnpm registry --check");
step(
  "typecheck + lint",
  `pnpm turbo run typecheck lint --filter=@sites/${slug} --filter=web --output-logs=errors-only`,
);
if (!values["skip-build"])
  step("build", "pnpm turbo run build --filter=web --output-logs=errors-only");
step("playwright (hub + site)", "pnpm exec playwright test", WEB_DIR, {
  SITES: slug,
  SCREENS: "1",
});

log(
  `✓ ${site.name} passed. Screenshots: ${path.relative(ROOT, path.join(WEB_DIR, "test-results/screens"))}/{desktop,mobile}/${slug}*.png`,
);
log(`Next: pnpm screenshots ${slug}  (refresh hub thumbnails)`);
