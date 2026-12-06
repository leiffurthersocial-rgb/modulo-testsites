// Shared flat config. Every package re-exports this from its own eslint.config.js
// and may append rules. Based on eslint-config-next (Next 16 removed `next lint`).
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

/** Rules that keep sites isolated from each other. */
const isolation = {
  files: ["**/*.{ts,tsx}"],
  rules: {
    "no-restricted-imports": [
      "error",
      {
        patterns: [
          {
            group: ["@sites/*", "**/sites/*/**"],
            message:
              "Sites never import from other sites (or from the hub). Move unstyled shared code to @modulo/core.",
          },
        ],
      },
    ],
  },
};

export const base = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    settings: { next: { rootDir: ["apps/web/"] } },
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/consistent-type-imports": "error",
      "@next/next/no-html-link-for-pages": "off",
    },
  },
  globalIgnores([
    "**/.next/**",
    "**/out/**",
    "**/build/**",
    "**/next-env.d.ts",
    "**/playwright-report/**",
    "**/test-results/**",
  ]),
]);

/**
 * Vendored third-party components (React Bits) are kept byte-for-byte as upstream ships them, so
 * they can be diffed and updated. They are reviewed by hand (docs/elements.md), not linted.
 */
const vendor = globalIgnores(["**/src/vendor/**"]);

/** For site packages and the hub: base + isolation rules. */
export const site = defineConfig([...base, isolation, vendor]);

export default base;
