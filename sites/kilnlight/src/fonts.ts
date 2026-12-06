import localFont from "next/font/local";

// Hanken Grotesk: a warmer grotesque than Inter, with tabular figures for the energy readings.
const kilnSans = localFont({
  src: "../assets/fonts/hanken-grotesk-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--nf-body",
});

export const fontVariables = kilnSans.variable;
