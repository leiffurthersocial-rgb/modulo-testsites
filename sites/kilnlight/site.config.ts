import { defineSite } from "@modulo/core/manifest";

export default defineSite({
  name: "Kilnlight",
  slug: "kilnlight",
  tagline: "The home battery that keeps your sunshine for tonight.",
  industry: "Home Energy",
  status: "wip",
  year: 2026,
  tags: ["dark", "aurora", "gradient", "product"],
  stack: ["Next.js", "Tailwind CSS", "CSS animation"],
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
    { what: "Icons, logo, aurora", author: "Original for this demo", license: "Original" },
    {
      what: "Grainient (React Bits)",
      author: "David Haz",
      license: "MIT + Commons Clause",
      url: "https://reactbits.dev/backgrounds/grainient",
    },
    {
      what: "SloshGauge (React Bits)",
      author: "David Haz",
      license: "MIT + Commons Clause",
      url: "https://reactbits.dev/micro/slosh-gauge",
    },
    {
      what: "Counter (React Bits)",
      author: "David Haz",
      license: "MIT + Commons Clause",
      url: "https://reactbits.dev/components/counter",
    },
  ],
  concept:
    "A dark 'aurora' product page for a home battery: drifting ember-coloured light behind a floating pill nav, and the app itself as the hero image. Reworked against the anti-slop research: no gradient word, no invented ratings or testimonials, no icon-chip cards, plain copy with prices on the first screen.",
});
