import { expect, test } from "@playwright/test";
import { watchConsole } from "./helpers";
import { hubRoutes, siteRoutes } from "./targets";

const SCREENS = !!process.env.SCREENS;

test.describe("hub", () => {
  for (const url of hubRoutes) {
    test(`hub ${url} renders cleanly`, async ({ page }) => {
      const problems = watchConsole(page);
      const res = await page.goto(url, { waitUntil: "networkidle" });
      expect(res?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("data-site", "hub");
      expect(problems).toEqual([]);
    });
  }
});

test.describe("sites", () => {
  for (const r of siteRoutes) {
    test(`${r.url} renders cleanly`, async ({ page }, info) => {
      const problems = watchConsole(page);
      const res = await page.goto(r.url, { waitUntil: "networkidle" });
      expect(res?.status(), "status").toBe(200);
      await expect(page.locator("html")).toHaveAttribute("data-site", r.slug);
      // Demo honesty: noindex + visible fictional-demo note on every page.
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
      expect(res?.headers()["x-robots-tag"]).toContain("noindex");
      await expect(page.locator("[data-demo-note]")).toBeVisible();
      // Exactly one <h1>, and no horizontal overflow at this viewport.
      await expect(page.locator("h1")).toHaveCount(1);
      // clientWidth, not innerWidth: on mobile emulation an overflowing page zooms out and
      // innerWidth grows with it, hiding the overflow.
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, "horizontal overflow (px)").toBeLessThanOrEqual(0);
      expect(problems).toEqual([]);
      if (SCREENS) {
        const name = r.url.replace(/^\/s\//, "").replaceAll("/", "__");
        await page.screenshot({
          path: `test-results/screens/${info.project.name}/${name}.png`,
          fullPage: true,
        });
      }
    });
  }
});

test("unknown routes get the global 404", async ({ page }) => {
  const res = await page.goto("/definitely-not-here");
  expect(res?.status()).toBe(404);
  await expect(page.locator("html")).toHaveAttribute("data-site", "not-found");
});
