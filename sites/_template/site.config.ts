import { defineSite } from "@modulo/core/manifest";

export default defineSite({
  name: "__NAME__",
  slug: "__SLUG__",
  tagline: "One line that says what this fictional company does.",
  industry: "Uncategorised",
  status: "draft",
  year: __YEAR__,
  tags: [],
  stack: ["Next.js", "Tailwind CSS"],
  accent: "#3355ff",
  languages: ["en"],
  pages: [{ path: "/", title: "Home" }],
  thumbnail: "/thumbs/__SLUG__-desktop.jpg",
  credits: [
    {
      what: "Inter (typeface)",
      author: "Rasmus Andersson",
      license: "OFL-1.1",
      url: "https://rsms.me/inter/",
    },
  ],
  concept: "",
});
