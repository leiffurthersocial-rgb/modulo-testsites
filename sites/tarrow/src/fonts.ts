import localFont from "next/font/local";

// Archivo variable (weight 100-900, width 62-125%): one family, used at different widths.
// The const name becomes the font-family name, so it is site-unique.
const tarrowArchivo = localFont({
  src: "../assets/fonts/archivo-latin-wdth-normal.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--nf-archivo",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

/** The real family name, for canvas text (TechText) which can't read CSS variables. */
export const archivoFamily = tarrowArchivo.style.fontFamily;
export const fontVariables = tarrowArchivo.variable;
