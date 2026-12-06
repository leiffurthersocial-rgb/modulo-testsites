/** All copy for Fennick Lido. An invented pool in an invented park. */
export type Kind = "slow" | "medium" | "fast" | "lessons" | "club" | "aquafit";

export const content = {
  nav: [
    { label: "Lanes today", hash: "lanes" },
    { label: "Prices", hash: "prices" },
    { label: "Getting here", hash: "visit" },
  ],
  action: "Buy a swim",
  hero: {
    title: "Heated outdoor pool in Fennick Park",
    lead: "A 50-metre lido from 1934, open every day of the year. The water is kept at 25 °C, even in January, when the steam rises off it.",
    facts: [
      { k: "Water", v: "25 °C" },
      { k: "Pool", v: "50 × 20 m, 8 lanes" },
      { k: "Open", v: "06:30–21:00 daily" },
    ],
    secondary: "See today's lanes",
    hint: "Move across the water.",
    open: { from: 6.5, to: 21 },
  },
  lanes: {
    title: "Lanes today",
    intro:
      "A typical Tuesday. Lanes are split by speed: swim in the one that matches yours and overtake at the wall. Club means Fennick Swimming Club training; lessons are for children.",
    start: 6.5,
    end: 21,
    kinds: {
      slow: "Slow",
      medium: "Medium",
      fast: "Fast",
      lessons: "Lessons",
      club: "Club",
      aquafit: "Aqua fit",
    } satisfies Record<Kind, string>,
    rows: [
      {
        lanes: "Lanes 1–2",
        blocks: [
          { kind: "slow", from: 6.5, to: 16 },
          { kind: "lessons", from: 16, to: 18 },
          { kind: "slow", from: 18, to: 21 },
        ],
      },
      {
        lanes: "Lanes 3–4",
        blocks: [
          { kind: "medium", from: 6.5, to: 19 },
          { kind: "aquafit", from: 19, to: 20 },
          { kind: "medium", from: 20, to: 21 },
        ],
      },
      { lanes: "Lanes 5–6", blocks: [{ kind: "fast", from: 6.5, to: 21 }] },
      {
        lanes: "Lanes 7–8",
        blocks: [
          { kind: "club", from: 6.5, to: 8 },
          { kind: "fast", from: 8, to: 17.5 },
          { kind: "club", from: 17.5, to: 19.5 },
          { kind: "fast", from: 19.5, to: 21 },
        ],
      },
    ] as { lanes: string; blocks: { kind: Kind; from: number; to: number }[] }[],
  },
  prices: {
    title: "Prices",
    intro: "Pay at the gate or buy ahead. Every swim includes the hot showers and a locker.",
    rows: [
      { name: "Adult swim", price: "€6.50" },
      { name: "Under 16", price: "€3.00" },
      { name: "Over 65", price: "€4.50" },
      { name: "10 swims", price: "€55", note: "valid for a year" },
      { name: "Month, unlimited", price: "€48" },
      { name: "Sauna, added to a swim", price: "€5" },
    ],
  },
  visit: {
    title: "Getting here",
    items: [
      { k: "Where", v: "North gate of Fennick Park, next to the bandstand." },
      { k: "Bus", v: "Lines 12 and 40 stop at Park North, two minutes' walk." },
      { k: "Bike", v: "Sixty covered racks inside the gate." },
      {
        k: "Also here",
        v: "A sauna by the deep end, a café on the terrace, and deckchairs from May to September.",
      },
    ],
  },
  footer: {
    legal: "© 2026 Fennick Lido",
    email: "hello@fennicklido.example",
  },
} as const;
