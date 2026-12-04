import localFont from "next/font/local";

// Fonts live in this package (assets/fonts) so builds never hit the network.
// Expose each as a --nf-* variable; tokens.css maps them to --site-font-*.
const body = localFont({
  src: "../assets/fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--nf-body",
});

export const fontVariables = body.variable;
