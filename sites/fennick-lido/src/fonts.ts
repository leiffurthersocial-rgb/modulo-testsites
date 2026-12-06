import localFont from "next/font/local";

// Josefin Sans: a geometric face with 1920s–30s proportions, the era most lidos were built in.
// Karla: a plain grotesque for timetables and text.
const lidoDisplay = localFont({
  src: "../assets/fonts/josefin-sans-latin-wght-normal.woff2",
  weight: "100 700",
  display: "swap",
  variable: "--nf-display",
});

const lidoText = localFont({
  src: "../assets/fonts/karla-latin-wght-normal.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--nf-text",
});

export const fontVariables = `${lidoDisplay.variable} ${lidoText.variable}`;
