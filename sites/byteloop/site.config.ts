import { defineSite } from "@modulo/core/manifest";

export default defineSite({
  name: "Byteloop",
  slug: "byteloop",
  tagline: "Event pipelines you can read like a log file.",
  industry: "Developer Tools",
  status: "wip",
  year: 2026,
  tags: ["bright", "mono", "saas"],
  stack: ["Next.js", "Tailwind CSS", "Motion"],
  accent: "#3b3bff",
  languages: ["en"],
  pages: [
    { path: "/", title: "Product" },
    { path: "/pricing", title: "Pricing" },
  ],
  thumbnail: "/thumbs/byteloop-desktop.jpg",
  credits: [
    {
      what: "JetBrains Mono (typeface)",
      author: "JetBrains",
      license: "OFL-1.1",
      url: "https://fontsource.org/fonts/jetbrains-mono",
    },
    {
      what: "Space Grotesk (typeface)",
      author: "Florian Karsten",
      license: "OFL-1.1",
      url: "https://fontsource.org/fonts/space-grotesk",
    },
    {
      what: "Motion (animation library)",
      author: "Motion Division",
      license: "MIT",
      url: "https://motion.dev",
    },
  ],
  concept:
    "The bright end of the range: white paper, electric blue and acid lime, everything set in mono. The hero terminal is the only animated part, and it's the only place the Motion library loads.",
});
