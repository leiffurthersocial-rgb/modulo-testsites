import "../styles.css";
import type { ReactNode } from "react";
import { siteMetadata, siteViewport } from "@modulo/core/seo";
import site from "../site.config";
import { fontVariables } from "./fonts";
import { SiteFooter } from "./sections/site-footer";
import { SiteHeader } from "./sections/site-header";

export const metadata = siteMetadata(site);
export const viewport = siteViewport("#0d0b09", { colorScheme: "dark" });

/** Root layout for this site: its own <html>/<body>. Re-exported by apps/web/app/s/aurum-atelier/layout.tsx. */
export default function SiteRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={site.languages[0]} data-site={site.slug} className={fontVariables}>
      <body className="bg-bg text-fg min-h-dvh">
        <a
          href="#main"
          className="focus:bg-fg focus:text-bg sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
