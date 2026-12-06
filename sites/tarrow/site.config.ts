import { defineSite } from "@modulo/core/manifest";

export default defineSite({
  name: "Tarrow Machine Works",
  slug: "tarrow",
  tagline: "A small CNC workshop making short runs of parts for scientific instrument makers.",
  industry: "Manufacturing",
  status: "wip",
  year: 2026,
  tags: ["light", "industrial", "3D", "three.js", "tables", "single page"],
  stack: ["Next.js", "Tailwind CSS", "three.js", "Canvas 2D"],
  accent: "#1d3a9e",
  languages: ["en"],
  pages: [{ path: "/", title: "Home" }],
  thumbnail: "/thumbs/tarrow-desktop.jpg",
  credits: [
    {
      what: "Archivo (typeface)",
      author: "Omnibus-Type",
      license: "OFL-1.1",
      url: "https://fontsource.org/fonts/archivo",
    },
    {
      what: "TechText (React Bits)",
      author: "David Haz",
      license: "MIT + Commons Clause",
      url: "https://reactbits.dev/text-animations/tech-text",
    },
    {
      what: "Crosshair (React Bits)",
      author: "David Haz",
      license: "MIT + Commons Clause",
      url: "https://reactbits.dev/animations/crosshair",
    },
    {
      what: "Counter (React Bits)",
      author: "David Haz",
      license: "MIT + Commons Clause",
      url: "https://reactbits.dev/components/counter",
    },
    {
      what: "three.js",
      author: "three.js authors",
      license: "MIT",
      url: "https://threejs.org/",
    },
    {
      what: "Auto Service HDRI",
      author: "Sergej Majboroda (Poly Haven)",
      license: "CC0",
      url: "https://polyhaven.com/a/auto_service",
    },
  ],
  concept:
    "The page reads like a workshop's own paperwork (spec tables, a drawing title block, an inspection report). The bold move is the hero: the lens cell from the drawing is machined live in three.js, op by op from a real toolpath, with chips flying and a machine readout beside it.",
});
