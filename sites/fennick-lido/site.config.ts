import { defineSite } from "@modulo/core/manifest";

export default defineSite({
  name: "Fennick Lido",
  slug: "fennick-lido",
  tagline: "A heated 50-metre outdoor pool in a park, open every day of the year.",
  industry: "Leisure",
  status: "wip",
  year: 2026,
  tags: ["light", "leisure", "webgl", "timetable", "single page"],
  stack: ["Next.js", "Tailwind CSS", "WebGL (ogl)"],
  accent: "#0b5f99",
  languages: ["en"],
  pages: [{ path: "/", title: "Home" }],
  thumbnail: "/thumbs/fennick-lido-desktop.jpg",
  credits: [
    {
      what: "Josefin Sans (typeface)",
      author: "Santiago Orozco",
      license: "OFL-1.1",
      url: "https://fontsource.org/fonts/josefin-sans",
    },
    {
      what: "Karla (typeface)",
      author: "Jonathan Pinhorn",
      license: "OFL-1.1",
      url: "https://fontsource.org/fonts/karla",
    },
    {
      what: "RippleDistortion (React Bits)",
      author: "David Haz",
      license: "MIT + Commons Clause",
      url: "https://reactbits.dev/animations/ripple-distortion",
    },
    {
      what: "OGL (WebGL library)",
      author: "Nathan Gordon",
      license: "MIT",
      url: "https://github.com/oframe/ogl",
    },
    { what: "Pool floor drawing", author: "Original for this demo", license: "Original" },
  ],
  concept:
    "An outdoor pool whose hero is the pool floor seen through water: tiles, lane lines and depth marks ripple under the pointer. The lane timetable is drawn like the pool from above.",
});
