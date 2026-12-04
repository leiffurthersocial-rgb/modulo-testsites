/**
 * pnpm screenshots [slug ...]
 *
 * Takes hub thumbnails (desktop 1440×900 and mobile 390×844) of each site's home page
 * into apps/web/public/thumbs/, then refreshes the registry. Needs a production build
 * (`pnpm build`) or BASE_URL pointing at a running server (e.g. a Vercel preview).
 * Shots use reduced motion so every animation is in its final state.
 */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { chromium } from "@playwright/test";
import { ROOT, THUMBS_DIR, ensureServer, loadAll, log } from "./lib.ts";

const only = process.argv.slice(2).filter((a) => !a.startsWith("-"));
const sites = (await loadAll()).filter((s) => !only.length || only.includes(s.slug));
if (!sites.length) {
  console.error(`No matching sites for: ${only.join(", ")}`);
  process.exit(1);
}

mkdirSync(THUMBS_DIR, { recursive: true });
const server = await ensureServer();
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined,
});

const variants = [
  {
    name: "desktop",
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    isMobile: false,
  },
  { name: "mobile", viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true },
] as const;

try {
  for (const site of sites) {
    for (const v of variants) {
      const ctx = await browser.newContext({ ...v, reducedMotion: "reduce", hasTouch: v.isMobile });
      const page = await ctx.newPage();
      await page.goto(`${server.url}/s/${site.slug}`, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(400);
      const file = path.join(THUMBS_DIR, `${site.slug}-${v.name}.jpg`);
      await page.screenshot({ path: file, type: "jpeg", quality: 82 });
      log(`${path.relative(ROOT, file)}`);
      await ctx.close();
    }
  }
} finally {
  await browser.close();
  server.stop();
}

execSync("pnpm registry", { cwd: ROOT, stdio: "inherit" });
