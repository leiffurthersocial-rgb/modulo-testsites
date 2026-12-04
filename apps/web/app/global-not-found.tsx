// With multiple root layouts there is no single layout to render a 404 inside,
// so this page brings its own (tiny, Tailwind-free) styles. See Next docs: global-not-found.
import "./global-not-found.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Not found — Modulo: Testsites",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" data-site="not-found">
      <body>
        <main>
          <p className="code">404</p>
          <h1>This page doesn’t exist.</h1>
          <p>
            <a href="/">Back to Modulo: Testsites</a>
          </p>
        </main>
      </body>
    </html>
  );
}
