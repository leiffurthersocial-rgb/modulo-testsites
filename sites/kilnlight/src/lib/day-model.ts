/**
 * A simulated sunny June day for a family home with Kilnlight Duo (20 kWh, 10 kW panels).
 * Invented numbers, but internally consistent: the battery is simulated step by step,
 * over two days so the second day starts where it ends.
 */
export type Step = {
  /** hour of day, 0–23.75 */
  hour: number;
  solar: number; // kW from the panels
  home: number; // kW the house uses
  grid: number; // kW: + selling to the grid, − buying from it
  battery: number; // % charged
  stored: number; // kWh in the battery
};

const CAPACITY = 20;
const RESERVE = 0.1 * CAPACITY;
const MAX_RATE = 5;
const DT = 0.25;

const solarAt = (h: number) =>
  h < 6 || h > 20 ? 0 : 5.6 * Math.sin((Math.PI * (h - 6)) / 14) ** 1.6;

const homeAt = (h: number) => {
  let kw =
    0.42 +
    1.7 * Math.exp(-(((h - 7.4) / 0.7) ** 2)) +
    3.1 * Math.exp(-(((h - 19.2) / 1.5) ** 2)) +
    0.6 * Math.exp(-(((h - 12.5) / 1) ** 2));
  if (h >= 12.5 && h < 14.5) kw += 2.2; // the car charges on sunshine
  return kw;
};

function simulate(): Step[] {
  let stored = 0.5 * CAPACITY;
  let day: Step[] = [];
  for (let pass = 0; pass < 2; pass++) {
    day = [];
    for (let i = 0; i < 96; i++) {
      const hour = i * DT;
      const solar = solarAt(hour);
      const home = homeAt(hour);
      const net = solar - home;
      let grid = 0;
      if (net > 0) {
        const charge = Math.min(net, MAX_RATE, (CAPACITY - stored) / DT);
        stored += charge * DT;
        grid = net - charge;
      } else {
        const draw = Math.min(-net, MAX_RATE, Math.max(0, (stored - RESERVE) / DT));
        stored -= draw * DT;
        grid = -(-net - draw);
      }
      day.push({ hour, solar, home, grid, stored, battery: (stored / CAPACITY) * 100 });
    }
  }
  return day;
}

export const DAY = simulate();

export const PHASES: { from: number; text: string }[] = [
  { from: 0, text: "Night. The house runs on what the battery stored yesterday afternoon." },
  {
    from: 6,
    text: "Morning: kettle, showers, school run. The panels are waking up and the battery covers the gap.",
  },
  {
    from: 9,
    text: "Mid-morning. The panels make more than the house needs, so the battery fills.",
  },
  { from: 12, text: "Midday. The battery was full before noon, so the car charges on sunshine." },
  {
    from: 14.5,
    text: "Afternoon. Nothing left to fill, so spare power is sold to the grid at the afternoon price.",
  },
  { from: 18, text: "Evening peak: cooking, lights, washing. All of it comes from the battery." },
  {
    from: 22,
    text: "Late. Only the fridge and the router are on. Tomorrow's sun refills the battery.",
  },
];

export const phaseAt = (hour: number) =>
  [...PHASES].reverse().find((p) => hour >= p.from)?.text ?? PHASES[0]!.text;

export const clock = (hour: number) => {
  const h = Math.floor(hour);
  const m = Math.round((hour - h) * 60);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
};
