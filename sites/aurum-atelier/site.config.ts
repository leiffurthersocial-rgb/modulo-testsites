import { defineSite } from "@modulo/core/manifest";

export default defineSite({
  name: "Aurum Atelier",
  slug: "aurum-atelier",
  tagline: "Slow jewellery, cast by hand in recycled gold.",
  industry: "Luxury & Jewellery",
  status: "live",
  year: 2026,
  tags: ["dark", "serif", "editorial"],
  stack: ["Next.js", "Tailwind CSS", "CSS scroll-driven animation"],
  accent: "#c8a25c",
  languages: ["en"],
  pages: [
    { path: "/", title: "Maison" },
    { path: "/collection", title: "Collection" },
  ],
  thumbnail: "/thumbs/aurum-atelier-desktop.jpg",
  credits: [
    {
      what: "Cormorant Garamond (typeface)",
      author: "Christian Thalmann",
      license: "OFL-1.1",
      url: "https://fontsource.org/fonts/cormorant-garamond",
    },
    {
      what: "Manrope (typeface)",
      author: "Mikhail Sharanda",
      license: "OFL-1.1",
      url: "https://fontsource.org/fonts/manrope",
    },
    { what: "Gem illustrations", author: "Made in CSS for this demo", license: "Original" },
  ],
  concept:
    "A proof site for the dark end of the range: near-black paper, warm ivory type set in a high-contrast serif, and motion that only fades and rises, slowly. All artwork is CSS, so the page ships no images at all.",
});
