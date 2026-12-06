// All copy lives here (typed). Kilnlight, its customers and its numbers are fictional.
export const content = {
  nav: [
    { label: "Battery", path: "/#features" },
    { label: "A day", path: "/#day" },
    { label: "Pricing", path: "/pricing" },
    { label: "FAQ", path: "/pricing#faq" },
  ],
  headerCta: { label: "Get a quote", path: "/pricing#quote" },

  home: {
    title: "Solar batteries for family homes",
    body: "Kilnlight stores what your panels make during the day and runs your home on it in the evening. If the grid goes down, your lights stay on.",
    ctas: [
      { label: "Get a quote", path: "/pricing#quote", variant: "light" },
      { label: "See prices", path: "/pricing", variant: "ghost" },
    ],
    facts: [
      { k: "From", v: "€6,900 installed" },
      { k: "Install", v: "one day" },
      { k: "Warranty", v: "15 years" },
    ],

    panel: {
      title: "Tonight",
      rows: [
        { icon: "sun", label: "Solar producing", value: "4.8", unit: "kW", active: true },
        {
          icon: "battery",
          label: "Battery charged to",
          value: "86",
          unit: "%",
          note: "11.2 kWh stored",
        },
        { icon: "grid", label: "Exporting to the grid", value: "1.3", unit: "kW" },
        { icon: "moon", label: "Home covered until", value: "07:40", unit: "" },
      ],
      footer: [
        { k: "Made today", v: "32.4 kWh" },
        { k: "From your own solar", v: "91%" },
      ],
      label: "Example screen from the Kilnlight app on a sunny day",
    },

    day: {
      title: "A day on one battery",
      intro:
        "Scroll through a sunny June day in a family home with Kilnlight Duo. The numbers are a simulation, worked out for every 15 minutes, and the picture is drawn from them.",
    },

    features: {
      title: "What the battery does",
      intro: "One unit on the wall, one app. These are the things it handles without you.",
      items: [
        {
          title: "Saves solar for when you use it",
          body: "After two weeks it knows when you cook, charge the car and sleep, and keeps enough stored for those hours.",
        },
        {
          title: "Keeps the power on in a cut",
          body: "It switches your home over in 0.4 seconds. When a storm warning is issued for your area, it charges up the night before.",
        },
        {
          title: "Sells spare energy at the best price",
          body: "Extra power goes back to the grid when the price is highest, within limits you set in the app.",
        },
        {
          title: "Fits in a hallway",
          body: "Fanless and 28 dB, about as loud as a fridge. 18 cm deep.",
        },
        {
          title: "Shows you every reading",
          body: "Live figures in the app, and a small e-ink display by the door.",
        },
        {
          title: "Grows in 10 kWh steps",
          body: "Start at 10 kWh and add modules up to 40 kWh when a heat pump or an electric car arrives.",
        },
      ],
    },

    how: {
      title: "From survey to switch-on",
      steps: [
        {
          title: "Send photos of your roof and fuse box",
          body: "We use them for a remote survey and send a fixed quote within 48 hours.",
        },
        {
          title: "One crew installs it in a day",
          body: "Panels, battery and display, fitted and tested in one visit.",
        },
        {
          title: "It learns your home",
          body: "The battery starts adjusting to your routine the first night. You can change any setting in the app.",
        },
      ],
    },

    final: {
      title: "Get a fixed price for your home",
      body: "Send a few details and roof photos. The quote arrives within 48 hours and doesn't change after the survey.",
      cta: { label: "Get a quote", path: "/pricing#quote" },
    },
  },

  pricing: {
    title: "Kilnlight prices",
    intro: "Every price includes installation, the app, the wall display and a 15-year warranty.",
    plans: [
      {
        name: "Kilnlight One",
        capacity: "10 kWh",
        price: "€6,900",
        note: "Small homes, apartments with a roof",
        features: ["Up to 5 kW solar", "Storm mode", "App + wall display"],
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
      },
      {
        name: "Whole Home",
        capacity: "30–40 kWh",
        price: "Custom",
        note: "Heat pumps, two EVs, workshops",
        features: ["Up to 20 kW solar", "Three-phase support", "Dedicated energy adviser"],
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
      title: "Get a quote",
      body: "Tell us about your home. We reply with a fixed price within 48 hours.",
      fields: { name: "Your name", email: "Email", postcode: "Postcode", roof: "Roof type" },
      roofs: ["Pitched tiles", "Pitched metal", "Flat roof", "Not sure"],
      submit: "Send for a quote",
    },
    note: "Kilnlight and its prices are fictional.",
  },

  footer: {
    legal: "© 2026 Kilnlight Energy. A fictional company.",
  },
} as const;

export type IconName = "sun" | "battery" | "grid" | "moon";
