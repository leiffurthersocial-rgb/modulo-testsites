import { defineSite } from "@modulo/core/manifest";

export default defineSite({
  name: "Lantern Line",
  slug: "lantern-line",
  tagline: "Overnight sleeper trains from Hamburg to five European cities.",
  industry: "Travel",
  status: "wip",
  year: 2026,
  tags: ["dark", "travel", "split-flap", "booking", "single page"],
  stack: ["Next.js", "Tailwind CSS", "Motion"],
  accent: "#f2b134",
  languages: ["en"],
  pages: [{ path: "/", title: "Home" }],
  thumbnail: "/thumbs/lantern-line-desktop.jpg",
  credits: [
    {
      what: "Big Shoulders Display (typeface)",
      author: "Patric King",
      license: "OFL-1.1",
      url: "https://fontsource.org/fonts/big-shoulders-display",
    },
    {
      what: "Atkinson Hyperlegible Next (typeface)",
      author: "Braille Institute",
      license: "OFL-1.1",
      url: "https://fontsource.org/fonts/atkinson-hyperlegible-next",
    },
    {
      what: "SplitFlapText and TearTicket (React Bits)",
      author: "David Haz",
      license: "MIT + Commons Clause",
      url: "https://reactbits.dev",
    },
    {
      what: "Motion (animation library)",
      author: "Motion",
      license: "MIT",
      url: "https://motion.dev",
    },
  ],
  concept:
    "A night-train operator whose hero is the station departure board itself: tonight's five trains clack into place on split flaps. Booking ends with a paper ticket you tear the stub off.",
});
