import { defineSite } from "@modulo/core/manifest";

export default defineSite({
  name: "Ostrel Glass Foundry",
  slug: "ostrel",
  tagline:
    "A small foundry casting glass floor tiles and pavement lights that let daylight into the room below.",
  industry: "Building materials",
  status: "wip",
  year: 2026,
  tags: ["dark", "WebGL", "shader", "configurator", "single page"],
  stack: ["Next.js", "Tailwind CSS", "WebGL (original shader)"],
  accent: "#bfe6de",
  languages: ["en"],
  pages: [{ path: "/", title: "Home" }],
  thumbnail: "/thumbs/ostrel-desktop.jpg",
  credits: [
    {
      what: "Bodoni Moda (typeface)",
      author: "Owen Earl (indestructible type*)",
      license: "OFL-1.1",
      url: "https://fontsource.org/fonts/bodoni-moda",
    },
    {
      what: "Schibsted Grotesk (typeface)",
      author: "Schibsted, Bakken & Bæck",
      license: "OFL-1.1",
      url: "https://fontsource.org/fonts/schibsted-grotesk",
    },
    {
      what: "Glass floor shader (original; idea from Spectral Tiles by React Bits Pro, no code used)",
      author: "Modulo",
      license: "Original work",
      url: "https://pro.reactbits.dev/docs/components/spectral-tiles",
    },
  ],
  concept:
    "The product is the hero: a live floor of cast glass tiles set on the diagonal, lit from below by drifting lamps, rendered by an original WebGL shader. Picking a colour or finish recasts the floor and preselects the sample order; the rest of the page is the foundry's paperwork (load table, annealing curve) in Bodoni and a plain grotesk.",
});
