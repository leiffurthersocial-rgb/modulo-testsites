import localFont from "next/font/local";

const byteloopMono = localFont({
  src: "../assets/fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  display: "swap",
  variable: "--nf-mono",
});

const byteloopGrotesk = localFont({
  src: "../assets/fonts/space-grotesk-latin-wght-normal.woff2",
  weight: "300 700",
  display: "swap",
  variable: "--nf-display",
});

export const fontVariables = `${byteloopMono.variable} ${byteloopGrotesk.variable}`;
