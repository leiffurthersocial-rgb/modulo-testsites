/**
 * The CNC program for the LC-40 lens cell, the part on the drawing further down the page.
 * Units are millimetres; part zero is the centre of the stock's top face. X and Y run across the
 * stock, Z is height (0 = top of stock, negative = into it), as on a real mill.
 *
 * Stock: 64 × 64 × 24 mm 6082 aluminium. The program faces the top, cuts the outside to Ø52,
 * bores Ø36, cuts the lens seat (Ø40 × 3 deep) and drills the three M2 tapping holes on Ø48.
 * Feeds are realistic for a small VMC; the hero plays them faster and says how much faster.
 */

export type Move = { x: number; y: number; z: number; rapid?: boolean };

export type Operation = {
  id: string;
  /** Shown in the readout. */
  label: string;
  tool: { name: string; radius: number; kind: "endmill" | "drill" };
  rpm: number;
  /** Cutting feed in mm/min. Rapids run at RAPID. */
  feed: number;
  moves: Move[];
};

export const STOCK = { size: 64, depth: 24 } as const;
export const SAFE_Z = 6;
export const RAPID = 15000; // mm/min

const T1 = { name: "T1  Ø10 carbide end mill", radius: 5, kind: "endmill" as const };
const T2 = { name: "T2  Ø1.6 carbide drill", radius: 0.8, kind: "drill" as const };

function circle(r: number, z: number, start = 0, steps = 72): Move[] {
  const out: Move[] = [];
  for (let i = 0; i <= steps; i++) {
    const a = start + (i / steps) * Math.PI * 2;
    out.push({ x: Math.cos(a) * r, y: Math.sin(a) * r, z });
  }
  return out;
}

/** A ramped descent along a circle: one turn from z0 down to z1, then one flat turn. */
function rampCircle(r: number, z0: number, z1: number, steps = 72): Move[] {
  const out: Move[] = [];
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    out.push({ x: Math.cos(a) * r, y: Math.sin(a) * r, z: z0 + (z1 - z0) * (i / steps) });
  }
  return out.concat(circle(r, z1, 0, steps));
}

function face(): Move[] {
  const z = -0.6;
  const half = STOCK.size / 2;
  const moves: Move[] = [{ x: -half - 8, y: -half + 3, z: SAFE_Z, rapid: true }];
  moves.push({ x: -half - 8, y: -half + 3, z });
  let dir = 1;
  for (let y = -half + 3; y <= half + 2; y += 7) {
    moves.push({ x: dir * (half + 8), y, z });
    const next = y + 7;
    if (next <= half + 2) moves.push({ x: dir * (half + 8), y: next, z });
    dir *= -1;
  }
  moves.push({ ...moves[moves.length - 1]!, z: SAFE_Z, rapid: true });
  return moves;
}

function outside(): Move[] {
  const moves: Move[] = [];
  const radii = [44, 38, 31]; // tool-centre radii, from the corners in to the finished Ø52
  for (const z of [-4, -8, -12, -16]) {
    for (const r of radii) {
      moves.push({ x: r, y: 0, z: SAFE_Z, rapid: true });
      moves.push({ x: r, y: 0, z: z + 4 > 0 ? 0 : z + 4, rapid: true });
      moves.push(...rampCircle(r, z + 4 > 0 ? 0 : z + 4, z, 96));
      moves.push({ x: r, y: 0, z: SAFE_Z, rapid: true });
    }
  }
  return moves;
}

function bore(): Move[] {
  const moves: Move[] = [{ x: 0, y: 0, z: SAFE_Z, rapid: true }];
  let top = -0.6;
  for (const z of [-4, -8, -12, -16]) {
    moves.push({ x: 2, y: 0, z: top, rapid: true });
    moves.push(...rampCircle(2, top, z, 36));
    for (const r of [6, 10, 13]) {
      moves.push({ x: r, y: 0, z });
      moves.push(...circle(r, z, 0, 72));
    }
    moves.push({ x: 0, y: 0, z });
    top = z;
  }
  moves.push({ x: 0, y: 0, z: SAFE_Z, rapid: true });
  return moves;
}

function seat(): Move[] {
  return [
    { x: 15, y: 0, z: SAFE_Z, rapid: true },
    { x: 15, y: 0, z: 0, rapid: true },
    ...rampCircle(15, 0, -3, 96),
    { x: 15, y: 0, z: SAFE_Z, rapid: true },
  ];
}

function holes(): Move[] {
  const moves: Move[] = [];
  for (const deg of [90, 210, 330]) {
    const a = (deg * Math.PI) / 180;
    const x = Math.cos(a) * 24;
    const y = Math.sin(a) * 24;
    moves.push({ x, y, z: SAFE_Z, rapid: true }, { x, y, z: -2, rapid: true });
    for (const z of [-5, -8, -10]) {
      moves.push({ x, y, z }, { x, y, z: -2, rapid: true });
    }
    moves.push({ x, y, z: SAFE_Z, rapid: true });
  }
  return moves;
}

export const PROGRAM: Operation[] = [
  { id: "op10", label: "OP10  Face top", tool: T1, rpm: 12000, feed: 2400, moves: face() },
  {
    id: "op20",
    label: "OP20  Outside profile Ø52",
    tool: T1,
    rpm: 12000,
    feed: 1800,
    moves: outside(),
  },
  { id: "op30", label: "OP30  Bore Ø36", tool: T1, rpm: 12000, feed: 1500, moves: bore() },
  { id: "op40", label: "OP40  Lens seat Ø40 × 3", tool: T1, rpm: 12000, feed: 1200, moves: seat() },
  {
    id: "op50",
    label: "OP50  Drill 3 × Ø1.6 on Ø48",
    tool: T2,
    rpm: 8000,
    feed: 300,
    moves: holes(),
  },
];

/** One straight move of the program with its timing, flattened for playback. */
export type Segment = {
  op: number;
  from: Move;
  to: Move;
  /** Real machine time for this move, in seconds. */
  seconds: number;
  /** Real machine time at the start of this move. */
  at: number;
};

export function flatten(program: Operation[] = PROGRAM): { segments: Segment[]; total: number } {
  const segments: Segment[] = [];
  let at = 0;
  let prev: Move = { x: 0, y: 0, z: SAFE_Z + 30 };
  program.forEach((op, i) => {
    for (const m of op.moves) {
      const d = Math.hypot(m.x - prev.x, m.y - prev.y, m.z - prev.z);
      if (d > 1e-6) {
        const seconds = (d / (m.rapid ? RAPID : op.feed)) * 60;
        segments.push({ op: i, from: prev, to: m, seconds, at });
        at += seconds;
      }
      prev = m;
    }
    // Tool change / settle between operations.
    at += 4;
  });
  return { segments, total: at };
}

export function formatTime(seconds: number) {
  const s = Math.round(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
