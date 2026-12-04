import { pageUrls } from "@modulo/core/manifest";
import { allSites } from "@modulo/registry";

/**
 * Which sites to test. SITES="a,b" limits the run (CI passes only changed sites);
 * SITES="none" tests only the hub; unset tests everything.
 */
const filter = process.env.SITES?.split(",")
  .map((s) => s.trim())
  .filter(Boolean);

export const sites = allSites.filter((s) => !filter || filter.includes(s.slug));

export const siteRoutes = sites.flatMap((s) =>
  s.pages.flatMap((p) =>
    pageUrls(p).map((path) => ({
      slug: s.slug,
      title: p.title,
      url: `/s/${s.slug}${path === "/" ? "" : path}`,
    })),
  ),
);

export const hubRoutes = ["/", ...allSites.map((s) => `/work/${s.slug}`)];
