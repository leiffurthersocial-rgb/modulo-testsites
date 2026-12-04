import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const production = process.env.VERCEL_ENV === "production";
  return {
    // Preview deployments are never indexed; on production only the hub is.
    rules: production
      ? { userAgent: "*", allow: "/", disallow: "/s/" }
      : { userAgent: "*", disallow: "/" },
  };
}
