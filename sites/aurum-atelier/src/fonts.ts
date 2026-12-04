import localFont from "next/font/local";

const aurumSerif = localFont({
  src: [
    {
      path: "../assets/fonts/cormorant-garamond-latin-wght-normal.woff2",
      weight: "300 700",
      style: "normal",
    },
    {
      path: "../assets/fonts/cormorant-garamond-latin-wght-italic.woff2",
      weight: "300 700",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--nf-display",
});

const aurumSans = localFont({
  src: "../assets/fonts/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--nf-body",
});

export const fontVariables = `${aurumSerif.variable} ${aurumSans.variable}`;
