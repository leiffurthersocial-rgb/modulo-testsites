import localFont from "next/font/local";

const hubGeist = localFont({
  src: "../assets/fonts/geist-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--nf-geist",
});
const hubGeistMono = localFont({
  src: "../assets/fonts/geist-mono-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--nf-geist-mono",
});

export const fontVariables = `${hubGeist.variable} ${hubGeistMono.variable}`;
