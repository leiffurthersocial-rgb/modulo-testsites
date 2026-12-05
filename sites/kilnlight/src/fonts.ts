import localFont from "next/font/local";

const kilnSans = localFont({
  src: "../assets/fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--nf-body",
});

const kilnMono = localFont({
  src: "../assets/fonts/geist-mono-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--nf-mono",
});

export const fontVariables = `${kilnSans.variable} ${kilnMono.variable}`;
