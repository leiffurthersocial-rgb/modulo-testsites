import "../styles.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { fontVariables } from "./fonts";
import { SiteIndexHeader } from "./components/header";

// SITE_URL overrides; on Vercel the production URL is provided automatically.
const siteUrl =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Modulo: Testsites", template: "%s — Modulo: Testsites" },
  description: "A portfolio of fully custom websites for fictional companies.",
  robots: process.env.VERCEL_ENV === "production" ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#f4f4f1", colorScheme: "only light" };

export default function HubRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-site="hub" className={fontVariables}>
      <body className="bg-paper text-ink min-h-dvh">
        <a
          href="#main"
          className="focus:bg-ink focus:text-paper sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <SiteIndexHeader />
        <main id="main">{children}</main>
        <footer className="border-rule text-ink-3 mx-auto mt-24 max-w-[1600px] border-t px-5 py-8 font-mono text-[11px] tracking-wide uppercase sm:px-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row">
            <p>Modulo: Testsites — every company shown here is fictional.</p>
            <p>Names, logos and people are invented. No real data is collected.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
