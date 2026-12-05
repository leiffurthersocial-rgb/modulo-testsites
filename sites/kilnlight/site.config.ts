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
      what: "Inter (typeface)",
      author: "Rasmus Andersson",
      license: "OFL-1.1",
      url: "https://fontsource.org/fonts/inter",
    },
    {
      what: "Geist Mono (typeface)",
      author: "Vercel",
      license: "OFL-1.1",
      url: "https://fontsource.org/fonts/geist-mono",
    },
    { what: "Icons, logo, aurora", author: "Original for this demo", license: "Original" },
  ],
  concept:
    "A dark 'aurora' product page for a home battery: drifting ember-coloured light behind a floating pill nav, a gradient word in the headline, and the app itself as the hero image, a live energy panel instead of a screenshot. Everything is CSS and SVG; the only JavaScript is the ticking solar reading and the mock quote form.",
});
