import localFont from "next/font/local";

// Big Shoulders Display: a condensed grotesque drawn from city signage, used for headings and
// the departure board. Atkinson Hyperlegible Next: designed for legibility, used for text.
const lanternBoard = localFont({
  src: "../assets/fonts/big-shoulders-display-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--nf-board",
});

const lanternText = localFont({
  src: "../assets/fonts/atkinson-hyperlegible-next-latin-wght-normal.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--nf-text",
});

export const fontVariables = `${lanternBoard.variable} ${lanternText.variable}`;
