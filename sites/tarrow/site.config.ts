import { defineSite } from "@modulo/core/manifest";

export default defineSite({
  name: "Tarrow Machine Works",
  slug: "tarrow",
  tagline: "A small CNC workshop making short runs of parts for scientific instrument makers.",
  industry: "Manufacturing",
  status: "wip",
  year: 2026,
  tags: ["light", "industrial", "tables", "interactive type", "single page"],
  stack: ["Next.js", "Tailwind CSS", "Canvas 2D"],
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
  ],
  concept:
    "Built from the anti-slop research: the page reads like a workshop's own paperwork (spec tables, a drawing title block, measured figures). The one bold move is the shop's tolerance drawn as a dimensioned figure you can move the pointer over.",
});
