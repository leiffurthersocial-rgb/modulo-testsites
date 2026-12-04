import { readFileSync } from "node:fs";
import type { NextConfig } from "next";

// Every workspace package the app renders (@modulo/*, @sites/*), read from package.json
// so new sites need no config change. transpilePackages takes names, not globs.
const pkg = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8")) as {
  dependencies: Record<string, string>;
};
const workspacePackages = Object.keys(pkg.dependencies).filter(
  (d) => d.startsWith("@sites/") || d.startsWith("@modulo/"),
);

const nextConfig: NextConfig = {
  transpilePackages: workspacePackages,
  reactStrictMode: true,
  poweredByHeader: false,
  typedRoutes: false,
  experimental: {
    // Multiple root layouts → no single layout to build a 404 from.
    globalNotFound: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        // Fictional companies: never indexed, belt and braces with the metadata robots tag.
        source: "/s/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
