import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import type { SiteManifest } from "../packages/core/src/manifest.ts";
import { validateManifest } from "../packages/core/src/manifest.ts";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const SITES_DIR = path.join(ROOT, "sites");
export const WEB_DIR = path.join(ROOT, "apps/web");
export const APP_DIR = path.join(WEB_DIR, "app");
export const THUMBS_DIR = path.join(WEB_DIR, "public/thumbs");

/** Reserved slugs: they would collide with hub routes or tooling. */
export const RESERVED = new Set(["hub", "work", "s", "api", "thumbs", "template", "_template"]);

export function siteSlugs(): string[] {
  return readdirSync(SITES_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith("_") && !d.name.startsWith("."))
    .filter((d) => existsSync(path.join(SITES_DIR, d.name, "site.config.ts")))
    .map((d) => d.name)
    .sort();
}

export async function loadManifest(slug: string): Promise<SiteManifest> {
  const file = path.join(SITES_DIR, slug, "site.config.ts");
  const mod = (await import(pathToFileURL(file).href)) as { default: SiteManifest };
  const m = mod.default;
  const errors = validateManifest(m);
  if (m.slug !== slug) errors.push(`slug "${m.slug}" must match folder name "${slug}"`);
  if (errors.length) throw new Error(`sites/${slug}/site.config.ts:\n- ${errors.join("\n- ")}`);
  return m;
}

export async function loadAll(): Promise<SiteManifest[]> {
  return Promise.all(siteSlugs().map(loadManifest));
}

export function log(msg: string) {
  console.log(`\x1b[36m›\x1b[0m ${msg}`);
}

/** Starts `next start` on a free-ish port unless BASE_URL points at a running server. */
export async function ensureServer(): Promise<{ url: string; stop: () => void }> {
  const { spawn } = await import("node:child_process");
  const fromEnv = process.env.BASE_URL;
  if (fromEnv) return { url: fromEnv, stop: () => {} };
  if (!existsSync(path.join(WEB_DIR, ".next/BUILD_ID"))) {
    throw new Error("No production build found. Run `pnpm build` first (or set BASE_URL).");
  }
  const port = Number(process.env.PORT ?? 3200);
  const url = `http://localhost:${port}`;
  const child = spawn("pnpm", ["exec", "next", "start", "-p", String(port)], {
    cwd: WEB_DIR,
    stdio: "ignore",
  });
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return { url, stop: () => child.kill() };
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  child.kill();
  throw new Error(`next start did not come up on ${url}`);
}
