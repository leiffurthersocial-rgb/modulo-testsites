import site from "../../site.config";

/** Base path of this site. Change here only if the site moves (e.g. to a subdomain). */
export const BASE = `/s/${site.slug}`;

/** Internal link inside this site: href("/about") → "/s/<slug>/about". */
export function href(path: string = "/"): string {
  return path === "/" ? BASE : `${BASE}${path}`;
}
