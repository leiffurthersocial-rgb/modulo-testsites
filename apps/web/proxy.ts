// Next 16 renamed middleware.ts → proxy.ts (Node.js runtime by default).
import { type NextRequest, NextResponse } from "next/server";
import { hiddenSlugs } from "@modulo/registry";

/**
 * Optional subdomain mapping: set SITES_ROOT_DOMAIN=example.com and add a wildcard
 * domain (*.example.com) in Vercel. Then <slug>.example.com/x is served from /s/<slug>/x.
 * Off unless the env var is set.
 */
const ROOT_DOMAIN = process.env.SITES_ROOT_DOMAIN;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (ROOT_DOMAIN) {
    const host = (request.headers.get("host") ?? "").split(":")[0] ?? "";
    if (host.endsWith(`.${ROOT_DOMAIN}`)) {
      const sub = host.slice(0, -(ROOT_DOMAIN.length + 1));
      if (sub && sub !== "www" && !pathname.startsWith("/_next") && !pathname.startsWith("/s/")) {
        const url = request.nextUrl.clone();
        url.pathname = `/s/${sub}${pathname === "/" ? "" : pathname}`;
        return NextResponse.rewrite(url);
      }
    }
  }

  // Draft sites are hidden on production (VERCEL_ENV=production) and visible on previews.
  const slug = pathname.match(/^\/s\/([^/]+)/)?.[1];
  if (slug && hiddenSlugs.includes(slug)) {
    return new NextResponse("Not found", { status: 404, headers: { "X-Robots-Tag": "noindex" } });
  }
  return NextResponse.next();
}

// Must be a static literal (Next analyses it at build time).
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|thumbs/).*)"],
};
