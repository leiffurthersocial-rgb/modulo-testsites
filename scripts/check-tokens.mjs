#!/usr/bin/env node
/**
 * Fails when a site/hub uses Tailwind's default palette (text-white, bg-slate-900, …).
 * Each package removes the defaults (`--color-*: initial`), so those classes silently
 * render nothing. Use the package's own tokens instead (text-fg, bg-accent, …).
 * Run from a package directory: `node ../../scripts/check-tokens.mjs`.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const PALETTE =
  "white|black|slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const PROPS =
  "text|bg|border|ring|fill|stroke|from|via|to|outline|decoration|divide|shadow|accent|caret|placeholder";
const re = new RegExp(
  `(?<![\\w-])(?:[\\w-]+:)*(?:${PROPS})-(?:${PALETTE})(?:-\\d{2,3})?(?:/\\d+)?(?![\\w-])`,
  "g",
);

const root = path.resolve(process.argv[2] ?? "src");
// Tokens a package defines itself are allowed even if they share a palette name (e.g. --color-lime).
const css = ["styles.css", "../styles.css"].map((f) => path.join(root, f));
const own = new Set();
for (const f of css) {
  try {
    for (const m of readFileSync(f, "utf8").matchAll(/--color-([\w-]+):/g)) own.add(m[1]);
  } catch {}
}

const hits = [];
const walk = (dir) => {
  for (const e of readdirSync(dir)) {
    const p = path.join(dir, e);
    // Vendored third-party source (src/vendor) is kept unchanged; its default-palette classes
    // simply render nothing, which is what we want.
    if (statSync(p).isDirectory()) {
      if (e !== "vendor") walk(p);
      continue;
    } else if (/\.(tsx?|jsx?|mdx)$/.test(e)) {
      readFileSync(p, "utf8")
        .split("\n")
        .forEach((line, i) => {
          for (const m of line.matchAll(re)) {
            const name = m[0]
              .split(":")
              .pop()
              .replace(new RegExp(`^(?:${PROPS})-`), "")
              .replace(/\/\d+$/, "");
            if (!own.has(name)) hits.push(`${path.relative(process.cwd(), p)}:${i + 1}  ${m[0]}`);
          }
        });
    }
  }
};
walk(root);
if (hits.length) {
  console.error(
    `Default Tailwind palette classes found (they render nothing here; use your tokens):\n  ${hits.join("\n  ")}`,
  );
  process.exit(1);
}
