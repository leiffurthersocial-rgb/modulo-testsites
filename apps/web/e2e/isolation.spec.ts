/**
 * Proves that sites and the hub never share CSS, fonts or tokens:
 * hub → site A → hub → site B, checking each document after a real click.
 */
import { expect, test, type Page } from "@playwright/test";
import { scopesInCss, watchConsole } from "./helpers";

// Fixtures: a light site and a dark site with different fonts. B needs a "Pricing" link in its
// main nav (step 5). If you change these sites' tokens or fonts, update the values here.
const A = {
  slug: "tarrow",
  font: "tarrowArchivo",
  fontPrefix: "tarrow",
  bg: "rgb(232, 234, 231)",
  value: "#e8eae7",
};
const B = {
  slug: "kilnlight",
  font: "kilnSans",
  fontPrefix: "kiln",
  bg: "rgb(10, 10, 12)",
  value: "#0a0a0c",
};
const HUB = { font: "hubGeist", bg: "rgb(244, 244, 241)" };
const ALL_FONTS = [A.fontPrefix, B.fontPrefix, HUB.font, "hubGeistMono"];

async function snapshot(page: Page) {
  return page.evaluate(() => {
    const html = document.documentElement;
    const cs = getComputedStyle(document.body);
    const root = getComputedStyle(html);
    return {
      site: html.dataset.site,
      font: cs.fontFamily,
      bg: cs.backgroundColor,
      siteBg: root.getPropertyValue("--site-bg").trim(),
      hubPaper: root.getPropertyValue("--hub-paper").trim(),
      sheets: Array.from(document.querySelectorAll('link[rel="stylesheet"]')).map(
        (l) => (l as HTMLLinkElement).href,
      ),
      fonts: Array.from(document.fonts).map((f) => f.family.replaceAll('"', "")),
      marker: (window as unknown as { __modulo?: string }).__modulo,
    };
  });
}

function onlyFonts(fonts: string[], allowed: string[]) {
  const loaded = new Set(fonts.filter((f) => ALL_FONTS.some((n) => f.startsWith(n))));
  for (const f of loaded)
    expect(
      allowed.some((a) => f.startsWith(a)),
      `unexpected font ${f}`,
    ).toBe(true);
}

/** Leave a marker on window; a full page load wipes it. */
const mark = (page: Page) =>
  page.evaluate(() => ((window as unknown as { __modulo: string }).__modulo = "set"));

test("hub → A → hub → B shows no CSS, font or token leakage", async ({ page }) => {
  const problems = watchConsole(page);

  // 1. Hub
  await page.goto("/");
  const hub1 = await snapshot(page);
  expect(hub1.site).toBe("hub");
  expect(hub1.font).toContain(HUB.font);
  expect(hub1.bg).toBe(HUB.bg);
  expect(hub1.siteBg).toBe("");
  expect(await scopesInCss(page)).toEqual(["hub"]);

  // 2. Hub → case study (client-side, same root layout) → "Open site" (full load into site A)
  await page.locator(`[data-site-card="${A.slug}"] a`).click();
  await expect(page).toHaveURL(`/work/${A.slug}`);
  await mark(page);
  await page.getByRole("link", { name: /open site/i }).click();
  await expect(page).toHaveURL(`/s/${A.slug}`);
  await page.waitForLoadState("networkidle");
  const a = await snapshot(page);
  expect(a.marker, "navigation into a site must be a full page load").toBeUndefined();
  expect(a.site).toBe(A.slug);
  expect(a.font).toContain(A.font);
  expect(a.font).not.toContain(HUB.font);
  expect(a.bg).toBe(A.bg);
  expect(a.siteBg).toBe(A.value);
  expect(a.hubPaper, "hub tokens must not exist on a site").toBe("");
  expect(await scopesInCss(page)).toEqual([A.slug]);
  expect(
    a.sheets.filter((s) => hub1.sheets.includes(s)),
    "shared stylesheets",
  ).toEqual([]);
  onlyFonts(a.fonts, [A.fontPrefix]);

  // 3. Site A → hub via the demo note (plain <a>, full load)
  await mark(page);
  await page.locator("[data-demo-note] a").click();
  await expect(page).toHaveURL("/");
  await page.waitForLoadState("networkidle");
  const hub2 = await snapshot(page);
  expect(hub2.marker).toBeUndefined();
  expect(hub2.site).toBe("hub");
  expect(hub2.font).toContain(HUB.font);
  expect(hub2.bg).toBe(HUB.bg);
  expect(hub2.siteBg, "site A tokens must not survive").toBe("");
  expect(await scopesInCss(page)).toEqual(["hub"]);
  onlyFonts(hub2.fonts, ["hubGeist"]);

  // 4. Hub → site B
  await page.locator(`[data-site-card="${B.slug}"] a`).click();
  await expect(page).toHaveURL(`/work/${B.slug}`);
  await page.getByRole("link", { name: /open site/i }).click();
  await expect(page).toHaveURL(`/s/${B.slug}`);
  await page.waitForLoadState("networkidle");
  const b = await snapshot(page);
  expect(b.site).toBe(B.slug);
  expect(b.font).toContain(B.font);
  expect(b.font).not.toContain(A.font);
  expect(b.font).not.toContain(HUB.font);
  expect(b.bg).toBe(B.bg);
  expect(b.siteBg).toBe(B.value);
  expect(b.hubPaper).toBe("");
  expect(await scopesInCss(page)).toEqual([B.slug]);
  expect(b.sheets.filter((s) => a.sheets.includes(s) || hub1.sheets.includes(s))).toEqual([]);
  onlyFonts(b.fonts, [B.fontPrefix]);

  // 5. Inside a site, navigation stays client-side (same root layout).
  await mark(page);
  await page
    .getByRole("navigation", { name: "Main" })
    .getByRole("link", { name: "Pricing" })
    .click();
  await expect(page).toHaveURL(`/s/${B.slug}/pricing`);
  expect((await snapshot(page)).marker).toBe("set");

  expect(problems).toEqual([]);
});
