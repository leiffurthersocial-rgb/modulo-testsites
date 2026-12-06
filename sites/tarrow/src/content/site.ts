/** All copy for Tarrow Machine Works. Invented company; every figure describes the fictional shop. */
export const content = {
  nav: [
    { label: "Parts", hash: "parts" },
    { label: "How an order runs", hash: "process" },
    { label: "Machines", hash: "machines" },
    { label: "Prices", hash: "prices" },
  ],
  action: "Send a drawing",
  hero: {
    title: "CNC parts for scientific instrument makers",
    lead: "We machine 1 to 200 parts at a time in aluminium, stainless steel, titanium and PEEK, and every batch ships with a measured inspection report.",
    facts: [
      { term: "Quote", value: "within one working day" },
      { term: "Lead time", value: "from 8 working days" },
      { term: "Batch size", value: "1 to 200 parts" },
    ],
    secondary: "See price examples",
  },
  tolerance: {
    figure: "±0.005 mm",
    text: "Our standard tolerance on turned and bored diameters. Tighter tolerances are possible and priced per feature.",
    hint: "Move the pointer over the figure, or drag a character.",
  },
  parts: {
    title: "Parts we make",
    intro:
      "Most of our work is for labs and small instrument companies: low volumes, tight fits, clean surfaces. These are the jobs we run every week.",
    columns: ["Part", "Usual material", "Quantity", "Lead time"],
    rows: [
      ["Optical mounts and lens cells", "6082 aluminium, black anodised", "5–100", "8 days"],
      ["Vacuum flanges and feedthrough bodies", "316L stainless steel", "2–50", "10 days"],
      ["Sample holders and cuvette frames", "PEEK or PTFE", "10–200", "6 days"],
      ["Sensor housings", "Grade 5 titanium", "1–40", "12 days"],
      ["Shafts, spacers and turned pins", "303 stainless or CZ121 brass", "20–200", "5 days"],
    ],
    note: "Lead times are working days from an accepted quote, before anodising or plating.",
  },
  process: {
    title: "How an order runs",
    steps: [
      {
        title: "You send a drawing",
        text: "A STEP file and a PDF with tolerances and finishes. A sketch with dimensions is fine for simple turned parts.",
      },
      {
        title: "We quote within one working day",
        text: "Prices for each quantity you ask about, and any feature we would change to make the part cheaper to machine.",
      },
      {
        title: "We make and measure a first part",
        text: "For batches over 20, one part is measured on the coordinate measuring machine and the report goes to you before the rest are cut.",
      },
      {
        title: "We run the batch",
        text: "Same program, same fixtures. Critical dimensions are checked on every fifth part.",
      },
      {
        title: "We inspect, clean and ship",
        text: "Parts are deburred, washed, bagged in sets and shipped with the measured values of every toleranced dimension.",
      },
    ],
  },
  machines: {
    title: "Machines in the workshop",
    intro: "Eight people, one room, five machines. Everything is cut and measured here.",
    items: [
      { name: "5-axis machining centre", spec: "Travel 650 × 520 × 475 mm" },
      { name: "Sliding-head lathe", spec: "Bar up to 32 mm, live tooling" },
      { name: "Vertical machining centres (two)", spec: "Travel 1000 × 500 × 500 mm" },
      { name: "Coordinate measuring machine", spec: "Volume 700 × 1000 × 600 mm, 1.9 µm accuracy" },
    ],
  },
  prices: {
    title: "Price examples",
    intro: "From quotes we sent in October 2026. Prices are per part, excluding VAT and shipping.",
    columns: ["Part", "Material", "Quantity", "Per part"],
    rows: [
      ["Lens cell, Ø40 mm, threaded", "6082 aluminium, anodised", "25", "€41"],
      ["KF40 flange adapter", "316L stainless steel", "10", "€96"],
      ["Cuvette holder, 4 positions", "PEEK", "50", "€23"],
      ["Spacer, Ø8 × 12 mm", "303 stainless steel", "200", "€2.60"],
    ],
    setup: "Every new part has a one-off setup fee of €180 for programming and fixtures.",
  },
  drawing: {
    title: "What we need from a drawing",
    intro:
      "This is the drawing for the lens cell being cut at the top of the page. A drawing like this gets a firm price the same day. Point at a feature to measure it.",
    points: [
      "Every diameter that has to fit something carries a tolerance or a fit, like Ø36 H7.",
      "Threads are named in full: M42 × 0.5, not just M42.",
      "Material and finish are in the title block.",
      "Anything without a tolerance is made to ±0.1 mm.",
    ],
  },
  report: {
    title: "Measured, not promised",
    intro:
      "Every batch ships with the measured value of every toleranced dimension. This is the first-article report for a batch of 25 LC-40 lens cells, measured on the coordinate measuring machine at 20 °C.",
    note: "Example report for the part on this page. The bar shows the tolerance band; the mark is where the part measured.",
    columns: ["Feature", "Nominal", "Tolerance", "Measured", "Deviation"],
    rows: [
      { feature: "Outside diameter", nominal: 52, lo: -0.05, hi: 0.05, measured: 51.987 },
      { feature: "Bore, Ø36 H7", nominal: 36, lo: 0, hi: 0.025, measured: 36.011 },
      { feature: "Lens seat diameter", nominal: 40, lo: -0.02, hi: 0.02, measured: 40.006 },
      { feature: "Lens seat depth", nominal: 3, lo: -0.02, hi: 0.02, measured: 2.994 },
      { feature: "Overall height", nominal: 14, lo: -0.05, hi: 0.05, measured: 14.012 },
      { feature: "Hole circle, 3 × M2", nominal: 48, lo: -0.05, hi: 0.05, measured: 48.018 },
    ],
    signed: "Measured by J. Okafor, 14 Oct 2026. Result: pass, 6 of 6 features in tolerance.",
  },
  estimator: {
    title: "Price the lens cell",
    intro:
      "A rough price for the part on the drawing. Your own parts get a firm quote within one working day.",
    materialLabel: "Material",
    quantityLabel: "Quantity",
    eachLabel: "Per part",
    totalLabel: "Batch total",
    setup: 180,
    materials: [
      { name: "Aluminium", perPart: 34 },
      { name: "Stainless steel", perPart: 61 },
      { name: "Titanium", perPart: 104 },
      { name: "PEEK", perPart: 44 },
    ],
    note: "Includes the €180 setup fee, excludes VAT, anodising and shipping.",
  },
  quote: {
    title: "Send a drawing",
    intro:
      "We reply with a price within one working day. Drawings stay with us and are never shared.",
    fields: {
      name: "Name",
      email: "Work email",
      quantity: "Quantity",
      material: "Material",
      file: "Drawing (STEP, PDF or DXF)",
      notes: "Anything we should know",
    },
    materials: [
      "Aluminium",
      "Stainless steel",
      "Titanium",
      "PEEK or PTFE",
      "Brass",
      "Not sure yet",
    ],
    submit: "Send drawing for a quote",
    sending: "Sending…",
  },
  footer: {
    company: "Tarrow Machine Works",
    address: "Unit 4, Coldharbour Works",
    hours: "Monday to Friday, 7:30 to 16:30",
    email: "quotes@tarrow.example",
    legal: "© 2026 Tarrow Machine Works",
  },
} as const;
