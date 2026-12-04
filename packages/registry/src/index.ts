import type { SiteManifest } from "@modulo/core/manifest";
import { generatedSites } from "./generated";

export type RegistryEntry = SiteManifest & {
  /** Whether `pnpm screenshots` has produced the thumbnail files. */
  hasThumbnail: boolean;
};

export const allSites: readonly RegistryEntry[] = generatedSites;

/**
 * Drafts are hidden on the production deployment (VERCEL_ENV=production) and
 * visible everywhere else (local dev, CI, preview deployments).
 */
export const showDrafts = process.env.VERCEL_ENV !== "production";

export function visibleSites(): RegistryEntry[] {
  return allSites.filter((s) => showDrafts || s.status !== "draft");
}

export function getSite(slug: string): RegistryEntry | undefined {
  return visibleSites().find((s) => s.slug === slug);
}

/** Slugs that must 404 on this deployment (used by proxy.ts). */
export const hiddenSlugs: readonly string[] = allSites
  .filter((s) => !showDrafts && s.status === "draft")
  .map((s) => s.slug);

export function facets(sites: readonly RegistryEntry[]) {
  const uniq = (xs: string[]) => [...new Set(xs)].sort((a, b) => a.localeCompare(b));
  return {
    industries: uniq(sites.map((s) => s.industry)),
    tags: uniq(sites.flatMap((s) => s.tags)),
    stack: uniq(sites.flatMap((s) => s.stack)),
  };
}
