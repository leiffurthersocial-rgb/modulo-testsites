/**
 * pnpm new-site <slug> [--name "Display Name"]
 *
 * Copies sites/_template to sites/<slug>, fills in placeholders, generates the
 * route files, registers it in the hub and installs dependencies.
 */
import { execSync } from "node:child_process";
import { cpSync, existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";
import { RESERVED, ROOT, SITES_DIR, log } from "./lib.ts";

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: { name: { type: "string" }, "skip-install": { type: "boolean" } },
});
const slug = positionals[0];

if (!slug || !/^[a-z][a-z0-9-]{1,38}[a-z0-9]$/.test(slug)) {
  console.error(
    'Usage: pnpm new-site <slug> [--name "Display Name"]\n  slug: kebab-case, 3–40 chars, e.g. nordlicht-optics',
  );
  process.exit(1);
}
if (RESERVED.has(slug)) {
  console.error(`"${slug}" is reserved.`);
  process.exit(1);
}
const dest = path.join(SITES_DIR, slug);
if (existsSync(dest)) {
  console.error(`sites/${slug} already exists.`);
  process.exit(1);
}

const name =
  values.name ??
  slug
    .split("-")
    .map((w) => w[0]!.toUpperCase() + w.slice(1))
    .join(" ");
const year = String(new Date().getFullYear());

cpSync(path.join(SITES_DIR, "_template"), dest, { recursive: true });

const TEXT = /\.(ts|tsx|css|md|json|js)$/;
function fill(dir: string) {
  for (const entry of readdirSync(dir)) {
    const p = path.join(dir, entry);
    if (statSync(p).isDirectory()) fill(p);
    else if (TEXT.test(entry)) {
      const src = readFileSync(p, "utf8");
      const out = src
        .replaceAll("__SLUG__", slug!)
        .replaceAll("__NAME__", name)
        .replaceAll("__YEAR__", year);
      if (out !== src) writeFileSync(p, out);
    }
  }
}
fill(dest);
log(`created sites/${slug} (${name})`);

const run = (cmd: string) => execSync(cmd, { cwd: ROOT, stdio: "inherit" });
// 1) link the new package into the workspace so its site.config.ts can resolve @modulo/core,
// 2) generate registry + route files + apps/web dependency, 3) link it into apps/web.
if (!values["skip-install"]) run("pnpm install --prefer-offline");
run("pnpm registry");
if (!values["skip-install"]) run("pnpm install --prefer-offline");

log(`done. Next:
  git switch -c site/${slug}
  pnpm dev            → http://localhost:3000/s/${slug}
  edit sites/${slug}/SITE.md with the brief, then follow .claude/commands/new-site.md`);
