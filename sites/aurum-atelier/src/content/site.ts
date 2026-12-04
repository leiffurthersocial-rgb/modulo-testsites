// All copy lives here (typed). Aurum Atelier is a fictional company.
export const content = {
  nav: [
    { label: "Maison", path: "/" },
    { label: "Collection", path: "/collection" },
  ],
  home: {
    eyebrow: "Atelier No. 7 — est. 1998",
    title: ["Gold that", "takes its time."],
    body: "Every piece is cast by hand from recycled gold, in a workshop of six, one commission at a time.",
    cta: { label: "View the collection", path: "/collection" },
    pillars: [
      {
        n: "I",
        title: "Recycled gold",
        body: "Reclaimed and refined in-house. Nothing newly mined.",
      },
      {
        n: "II",
        title: "Lost-wax casting",
        body: "Carved in wax, cast once, finished by the same hands.",
      },
      {
        n: "III",
        title: "Made to last",
        body: "Lifetime polishing and resizing, free, for every piece we make.",
      },
    ],
    quote: {
      text: "We make fewer things, and we make them slowly enough to be sure.",
      by: "The workshop, in its own words",
    },
  },
  collection: {
    title: "The Autumn Collection",
    intro: "Nine pieces in 18k recycled gold. Each is made to order in four to six weeks.",
    items: [
      { name: "Ember Ring", material: "18k yellow gold", price: "€1,480", hue: 0 },
      { name: "Tidal Cuff", material: "18k rose gold", price: "€3,200", hue: -12 },
      { name: "Moth Pendant", material: "18k yellow gold, seed pearl", price: "€940", hue: 8 },
      { name: "Hearth Signet", material: "18k yellow gold", price: "€1,960", hue: -4 },
      { name: "Low Sun Hoops", material: "18k white gold", price: "€1,120", hue: 40 },
      { name: "Lantern Studs", material: "18k yellow gold", price: "€560", hue: 4 },
    ],
  },
  footer: {
    legal: "© 2026 Aurum Atelier. A fictional company.",
  },
} as const;
