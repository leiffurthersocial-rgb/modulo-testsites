import localFont from "next/font/local";

// Bodoni Moda (optical sizes): hairline serifs that read like light along a glass edge.
const ostrelDisplay = localFont({
  src: "../assets/fonts/bodoni-moda-latin-opsz-normal.woff2",
  weight: "400 900",
  display: "swap",
  variable: "--nf-display",
});

// Schibsted Grotesk: plain, sturdy text and tabular figures for loads and sizes.
const ostrelText = localFont({
  src: "../assets/fonts/schibsted-grotesk-latin-wght-normal.woff2",
  weight: "400 900",
  display: "swap",
  variable: "--nf-body",
});

export const fontVariables = `${ostrelDisplay.variable} ${ostrelText.variable}`;
