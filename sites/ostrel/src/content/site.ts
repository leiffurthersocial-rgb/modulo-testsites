/** All copy for Ostrel Glass Foundry. Invented company; every figure describes the fictional foundry. */
export const glassColours = [
  {
    id: "clear",
    name: "Clear",
    glass: "#cfe9e2",
    glow: "#f1fffb",
    note: "Cast glass is never quite colourless: ours has the faint green of the sand it is made from. Lets through the most light.",
  },
  {
    id: "sea",
    name: "Sea green",
    glass: "#4fae9c",
    glow: "#c8f5ea",
    note: "The colour of old Victorian pavement lights. Our most ordered colour for restorations.",
  },
  {
    id: "amber",
    name: "Amber",
    glass: "#e09a3d",
    glow: "#ffe0a6",
    note: "Warm light for basements used as living space. Cuts blue light, so daylight below reads as late afternoon.",
  },
  {
    id: "smoke",
    name: "Smoke",
    glass: "#8b979a",
    glow: "#e4eef0",
    note: "A grey that hides what is below while still passing light. Chosen for bathrooms under walkways.",
  },
  {
    id: "cobalt",
    name: "Cobalt",
    glass: "#2f68c8",
    glow: "#bcd6ff",
    note: "Deep blue, made with a trace of cobalt oxide. Lets through the least light: a feature, not a skylight.",
  },
] as const;

export type GlassId = (typeof glassColours)[number]["id"];

export const content = {
  nav: [
    { label: "Tiles", hash: "tiles" },
    { label: "Colours", hash: "colours" },
    { label: "How a tile is made", hash: "made" },
    { label: "Samples", hash: "samples" },
  ],
  action: "Order a sample tile",
  hero: {
    title: "Cast glass floor tiles and pavement lights",
    lead: "We pour 40 mm glass tiles for floors you can walk on and pavements that light the room below. Every tile is annealed for three days and load tested before it leaves.",
    facts: [
      { term: "Load", value: "15 kN/m², 5 kN point" },
      { term: "Lead time", value: "3 weeks from order" },
      { term: "Sizes", value: "100 to 300 mm square" },
    ],
    secondary: "See the loads",
    pickerLabel: "Glass colour",
    finishLabel: "Top surface",
    finishes: [
      { id: "polished", label: "Polished", frost: 0 },
      { id: "sandblasted", label: "Sandblasted", frost: 1 },
    ],
    hint: "Move the pointer over the floor to light it from below. Click to send a pulse.",
    canvasLabel:
      "A floor of square glass tiles set on the diagonal in a dark iron frame, glowing from lights moving underneath.",
  },
  tiles: {
    title: "Three things we cast",
    intro:
      "All three are the same glass: soda-lime, poured into sand moulds at 1,450 °C. The difference is the frame and the load.",
    columns: ["Product", "Sizes", "Thickness", "Load", "Set in"],
    rows: [
      [
        "Walk-on floor tiles",
        "200, 250, 300 mm",
        "40 mm",
        "5 kN/m², 2 kN point",
        "Steel grid or upstand",
      ],
      [
        "Pavement lights",
        "100, 150 mm",
        "40 mm",
        "15 kN/m², 5 kN point",
        "Cast-iron or concrete frame",
      ],
      [
        "Rooflight blocks",
        "150, 200 mm",
        "30 mm",
        "1.5 kN/m² (maintenance)",
        "Aluminium grid, sealed",
      ],
    ],
    note: "Loads are for a single tile on a 10 mm bearing, tested at twice the stated value. Slip resistance of the sandblasted top: R11.",
  },
  colours: {
    title: "Five glass colours",
    intro:
      "Each colour is a separate melt, so a batch is always one colour. Pick one above and the floor at the top of the page is recast in it.",
  },
  made: {
    title: "How a tile is made",
    intro:
      "Glass that cools too fast cracks days later. Most of a tile's three weeks is spent being cooled slowly enough to stay whole.",
    curveLabel:
      "Temperature of a tile over its first 80 hours: poured at 1,450 °C, held at 540 °C to anneal, then cooled slowly to room temperature.",
    steps: [
      {
        at: 0,
        temp: 1450,
        title: "Pour",
        text: "Molten glass is ladled into a sand mould by two people. One tile takes about 40 seconds.",
      },
      {
        at: 2,
        temp: 540,
        title: "Into the lehr",
        text: "Still glowing, the tile goes into the annealing oven, the lehr, set to 540 °C.",
      },
      {
        at: 14,
        temp: 540,
        title: "Anneal",
        text: "Twelve hours at 540 °C lets the stress from pouring relax evenly through all 40 mm.",
      },
      {
        at: 72,
        temp: 30,
        title: "Cool",
        text: "Two and a half days of slow cooling. Opening the lehr early is how tiles crack in a customer's floor.",
      },
      {
        at: 80,
        temp: 20,
        title: "Grind and test",
        text: "Faces are ground flat, the top is polished or sandblasted, and one tile in twenty is broken on purpose in the load rig.",
      },
    ],
  },
  samples: {
    title: "Order a sample tile",
    intro:
      "A 100 mm tile in the colour and finish you choose, posted free within a week. Up to three samples per address.",
    fields: {
      colour: "Colour",
      finish: "Top surface",
      count: "How many",
      name: "Name",
      email: "Email",
      address: "Postal address",
      submit: "Order the sample",
      sending: "Ordering…",
      done: "Ordered. Your sample is cast from our next melt and posted within a week.",
      error: "That didn't go through. Try again in a moment.",
    },
  },
  faq: {
    title: "Questions we get",
    items: [
      {
        q: "Can I walk on it in wet weather?",
        a: "Choose the sandblasted top for anywhere that gets wet. It is rated R11, about the same as a textured stone floor. Polished tiles are for indoors.",
      },
      {
        q: "Can a car drive over a pavement light?",
        a: "Not ours. Pavement lights are rated for pedestrians and the occasional delivery trolley (15 kN/m²). For driveways we refer you to a specialist.",
      },
      {
        q: "Can you match old pavement lights?",
        a: "Usually. Send us a broken piece or a photo next to a ruler; we keep 40 years of mould patterns and can cast to an existing frame.",
      },
      {
        q: "Why three weeks?",
        a: "One week waiting for a melt in your colour, three days annealing, then grinding, testing and packing. We don't rush the cooling.",
      },
    ],
  },
  footer: {
    legal: "© 2026 Ostrel Glass Foundry. A fictional company.",
    address: "Unit 3, Kiln Lane",
    email: "orders@ostrel.example",
    hours: "Furnace lit Monday to Thursday",
  },
} as const;
