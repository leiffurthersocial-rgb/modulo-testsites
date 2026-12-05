// All copy lives here (typed). Kilnlight, its customers and its numbers are fictional.
export const content = {
  nav: [
    { label: "Product", path: "/#features" },
    { label: "How it works", path: "/#how" },
    { label: "Pricing", path: "/pricing" },
    { label: "FAQ", path: "/pricing#faq" },
  ],
  headerCta: { label: "Get a quote", path: "/pricing#quote" },

  home: {
    badge: "2026 — now with storm-ready backup",
    title: { before: "Sunlight by day,", highlight: "power", after: "all night." },
    body: "Kilnlight is the home battery that learns your day. It stores every spare watt your panels make, runs your evenings on sunshine, and keeps the lights on when the grid goes dark.",
    ctas: [
      { label: "Get a free quote", path: "/pricing#quote", icon: "sun" },
      { label: "Book a roof survey", path: "/pricing#quote", icon: "calendar" },
    ],
    reassurance: ["No deposit", "Installed in a day", "15-year warranty"],

    panel: {
      query: "tonight's forecast",
      chip: "Live",
      rows: [
        {
          icon: "sun",
          label: "Solar producing",
          value: "4.8",
          unit: "kW",
          live: true,
          active: true,
        },
        {
          icon: "battery",
          label: "Battery charged to",
          value: "86",
          unit: "%",
          note: "11.2 kWh stored",
        },
        { icon: "grid", label: "Exporting to the grid", value: "1.3", unit: "kW" },
        { icon: "moon", label: "Tonight covered until", value: "07:40", unit: "" },
      ],
      footer: [
        { k: "Today", v: "32.4 kWh made" },
        { k: "Self-powered", v: "91%" },
      ],
    },

    badge2: { kicker: "Rated by owners", title: "4.9 / 5 from 12,400 homes" },

    stats: [
      { v: "38,000", k: "homes running on Kilnlight" },
      { v: "1 day", k: "typical install, survey to switch-on" },
      { v: "72%", k: "average drop in grid bills" },
      { v: "0.4 s", k: "switch-over when the grid fails" },
    ],

    features: {
      eyebrow: "Product",
      title: "A battery that thinks in days, not watts.",
      items: [
        {
          icon: "spark",
          title: "Learns your day",
          body: "After two weeks it knows when you cook, charge the car and sleep, and saves sunshine for exactly then.",
        },
        {
          icon: "shield",
          title: "Storm mode",
          body: "When a storm warning lands for your area, it tops up from the grid overnight so you ride out any outage.",
        },
        {
          icon: "grid",
          title: "Sells at the peak",
          body: "Spare energy goes back to the grid when prices are highest, automatically, within the limits you set.",
        },
        {
          icon: "wave",
          title: "Quiet as a fridge",
          body: "Fanless, 28 dB, and slim enough for a hallway. No humming garage box.",
        },
        {
          icon: "phone",
          title: "One app, one wall display",
          body: "See every watt live, or glance at the e-ink wall display by the door.",
        },
        {
          icon: "stack",
          title: "Grows with you",
          body: "Start at 10 kWh and stack modules up to 40 kWh when the heat pump or EV arrives.",
        },
      ],
    },

    how: {
      eyebrow: "How it works",
      title: "From roof survey to running on sunshine in a week.",
      steps: [
        {
          n: "01",
          title: "Remote survey",
          body: "Send a few photos of your roof and fuse box. You get a fixed quote within 48 hours.",
        },
        {
          n: "02",
          title: "Installed in a day",
          body: "One certified crew, one visit. Panels, battery and display, tidied away by evening.",
        },
        {
          n: "03",
          title: "Live on sunshine",
          body: "Kilnlight starts learning that night. Most homes are 80%+ self-powered in the first month.",
        },
      ],
    },

    quote: {
      text: "Our last grid bill was €11. The battery just quietly does its thing, and the storm in March was the first outage our kids slept straight through.",
      by: "Ines R.",
      where: "Kilnlight Duo owner since 2025",
    },

    final: {
      title: "Keep the sun you already have.",
      body: "Get a fixed quote in 48 hours. No deposit, no pushy calls.",
      cta: { label: "Get a free quote", path: "/pricing#quote" },
    },
  },

  pricing: {
    title: "Simple systems, fixed prices.",
    intro: "Every price includes installation, the app, the wall display and a 15-year warranty.",
    plans: [
      {
        name: "Kilnlight One",
        capacity: "10 kWh",
        price: "€6,900",
        note: "Small homes, apartments with a roof",
        features: ["Up to 5 kW solar", "Storm mode", "App + wall display"],
        highlight: false,
      },
      {
        name: "Kilnlight Duo",
        capacity: "20 kWh",
        price: "€11,400",
        note: "Most family homes",
        features: [
          "Up to 10 kW solar",
          "Storm mode + peak selling",
          "Whole-home backup",
          "EV charging schedule",
        ],
        highlight: true,
      },
      {
        name: "Whole Home",
        capacity: "30–40 kWh",
        price: "Custom",
        note: "Heat pumps, two EVs, workshops",
        features: ["Up to 20 kW solar", "Three-phase support", "Dedicated energy adviser"],
        highlight: false,
      },
    ],
    faq: [
      {
        q: "Do I need solar panels already?",
        a: "No. We can fit panels and battery together, or add Kilnlight to panels you already have.",
      },
      {
        q: "What happens in a power cut?",
        a: "Kilnlight disconnects from the grid in under half a second and keeps your home running on stored and live solar power.",
      },
      {
        q: "How long does the battery last?",
        a: "It's warrantied for 15 years or 8,000 full cycles, and keeps at least 80% of its capacity over that time.",
      },
      {
        q: "Can I add more storage later?",
        a: "Yes. Modules stack in 10 kWh steps up to 40 kWh, installed in about an hour.",
      },
    ],
    form: {
      title: "Get a free quote",
      body: "Tell us a little about your home. We'll reply with a fixed price in 48 hours.",
      fields: { name: "Your name", email: "Email", postcode: "Postcode", roof: "Roof type" },
      roofs: ["Pitched tiles", "Pitched metal", "Flat roof", "Not sure"],
      submit: "Request my quote",
    },
    note: "All products, prices and reviews on this site are fictional.",
  },

  footer: {
    legal: "© 2026 Kilnlight Energy. A fictional company.",
  },
} as const;

export type IconName =
  | "sun"
  | "calendar"
  | "battery"
  | "grid"
  | "moon"
  | "spark"
  | "shield"
  | "wave"
  | "phone"
  | "stack"
  | "search"
  | "star";
