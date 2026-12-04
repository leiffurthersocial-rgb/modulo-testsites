// All copy lives here (typed). Byteloop is a fictional company.
export const content = {
  nav: [
    { label: "Product", path: "/" },
    { label: "Pricing", path: "/pricing" },
  ],
  home: {
    badge: "v2.4 — now with replay",
    title: "Event pipelines you can read like a log file.",
    body: "Byteloop turns webhooks, queues and cron jobs into one typed, replayable stream. Debug production with grep, not guesswork.",
    cta: { label: "Start free", path: "/pricing" },
    secondary: { label: "Read the docs", path: "/" },
    terminal: [
      "$ loop tail orders.*",
      "12:04:01  orders.created   #4821  ok   3ms",
      "12:04:01  orders.paid      #4821  ok   41ms",
      "12:04:02  orders.shipped   #4819  retry 2/5",
      "12:04:03  orders.shipped   #4819  ok   88ms",
      "$ loop replay #4819 --from=paid",
      "↺ replayed 3 events in 120ms",
    ],
    features: [
      {
        k: "01",
        title: "Typed streams",
        body: "Schemas live next to your code. Bad payloads fail at the edge, not at 3 a.m.",
      },
      {
        k: "02",
        title: "Replay anything",
        body: "Every event is kept for 30 days. Re-run a single order, or a whole bad deploy.",
      },
      {
        k: "03",
        title: "Grep-able by design",
        body: "One line per event, stable columns, plain text. Your terminal is the dashboard.",
      },
      {
        k: "04",
        title: "Runs where you run",
        body: "Self-host the open core, or let us run it. Same CLI either way.",
      },
    ],
    signup: {
      title: "Get the changelog",
      label: "Work email",
      placeholder: "you@company.dev",
      button: "Subscribe",
    },
  },
  pricing: {
    title: "Pricing",
    intro: "Pay for events, not seats. Every plan includes replay.",
    plans: [
      {
        name: "Hobby",
        price: "$0",
        unit: "/mo",
        events: "100k events",
        features: ["7-day retention", "1 project", "Community support"],
        highlight: false,
      },
      {
        name: "Team",
        price: "$49",
        unit: "/mo",
        events: "10M events",
        features: ["30-day retention", "Unlimited projects", "Replay API", "Email support"],
        highlight: true,
      },
      {
        name: "Scale",
        price: "Custom",
        unit: "",
        events: "Billions",
        features: ["Custom retention", "Self-hosted option", "SSO & audit log", "Shared channel"],
        highlight: false,
      },
    ],
    note: "All prices are fictional. Byteloop does not exist.",
  },
  footer: {
    legal: "© 2026 Byteloop Inc. A fictional company.",
  },
} as const;
