import type { Metadata, Viewport } from "next";
import type { SiteManifest } from "./manifest";

export const DEMO_LABEL = "Fictional demo — Modulo: Testsites";

/**
 * Root metadata for a site layout. Every /s/* page is noindex: these are
 * fictional companies and must never show up in search results.
 */
export function siteMetadata(site: SiteManifest, extra: Metadata = {}): Metadata {
  return {
    title: { default: site.name, template: `%s — ${site.name}` },
    description: `${site.tagline} (${DEMO_LABEL})`,
    applicationName: site.name,
    robots: {
      index: false,
      follow: false,
      nocache: true,
      googleBot: { index: false, follow: false },
    },
    other: { "modulo:demo": "fictional" },
    ...extra,
  };
}

export function siteViewport(themeColor: string, extra: Viewport = {}): Viewport {
  return { themeColor, colorScheme: "light", ...extra };
}

/** Metadata for one page inside a site. */
export function pageMetadata(title: string, description?: string): Metadata {
  return { title, ...(description ? { description } : {}) };
}
