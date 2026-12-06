import { defineSite } from "@modulo/core/manifest";

export default defineSite({
  name: "Kilnlight",
  slug: "kilnlight",
  tagline: "The home battery that keeps your sunshine for tonight.",
  industry: "Home Energy",
  status: "wip",
  year: 2026,
  tags: ["dark", "aurora", "scroll-driven", "canvas", "product"],
  stack: ["Next.js", "Tailwind CSS", "Canvas 2D", "WebGL (Grainient)"],
  accent: "#f0743e",
  languages: ["en"],
  pages: [
    { path: "/", title: "Home" },
    { path: "/pricing", title: "Pricing" },
  ],
  thumbnail: "/thumbs/kilnlight-desktop.jpg",
  credits: [
    {
      what: "Hanken Grotesk (typeface)",
      author: "Alfredo Marco Pradil",
      license: "OFL-1.1",
      url: "https://fontsource.org/fonts/hanken-grotesk",
    },
    {
      what: "Icons, logo, aurora, day scene",
      author: "Original for this demo",
      license: "Original",
    },
    {
      what: "Grainient (React Bits)",
      author: "David Haz",
      license: "MIT + Commons Clause",
      url: "https://reactbits.dev/backgrounds/grainient",
    },
  ],
  concept:
    "A dark 'aurora' product page for a home battery: drifting ember-coloured light behind a floating pill nav, and the app itself as the hero image. Reworked against the anti-slop research: no gradient word, no invented ratings or testimonials, no icon-chip cards, plain copy with prices on the first screen. The bold move is a scroll-driven day: a sticky scene of the house whose sky, sun, panels, battery and every flow of energy are drawn from a 15-minute simulation as you scroll through 24 hours.",
});
