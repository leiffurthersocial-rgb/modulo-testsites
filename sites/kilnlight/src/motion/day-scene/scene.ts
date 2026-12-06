/**
 * "A day on one battery" as a scene: a house with panels, a battery on the wall, the car and the
 * grid pole, under a sky that runs from night through an ember dawn, day and an ember dusk.
 * Canvas 2D, original for this site. The hour comes from scroll; every flow of energy in the
 * picture (dots running along the cables, their number and direction) is read from the
 * simulated day in ../../lib/day-model.ts, so the picture and the numbers always agree.
 */
import { DAY } from "../../lib/day-model";

type RGB = [number, number, number];
const hex = (h: string): RGB => {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const mix = (a: RGB, b: RGB, t: number): RGB => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];
const css = (c: RGB, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

// Sky keyframes in the site's ember palette: [top, middle, horizon].
const SKY = {
  night: [hex("#050507"), hex("#0a0a10"), hex("#16101a")] as RGB[],
  ember: [hex("#0c0709"), hex("#4a1410"), hex("#d4673a")] as RGB[],
  day: [hex("#2a1c1b"), hex("#80422a"), hex("#ebb46e")] as RGB[],
};
const ACCENT = hex("#f0743e");
const AMBER = hex("#f4c27a");
const WINDOW = hex("#ffb46b");

/** Interpolated reading at a fractional hour (the model has one step every 15 minutes). */
export function readingAt(hour: number) {
  const f = (((hour % 24) + 24) % 24) / 0.25;
  const i = Math.floor(f) % DAY.length;
  const j = (i + 1) % DAY.length;
  const t = f - Math.floor(f);
  const a = DAY[i]!;
  const b = DAY[j]!;
  const prev = DAY[(i - 1 + DAY.length) % DAY.length]!;
  const l = (x: number, y: number) => x + (y - x) * t;
  // Into the battery (+) or out of it (−), from the change in stored energy.
  const flowA = (a.stored - prev.stored) / 0.25;
  const flowB = (b.stored - a.stored) / 0.25;
  return {
    hour,
    solar: l(a.solar, b.solar),
    home: l(a.home, b.home),
    grid: l(a.grid, b.grid),
    battery: l(a.battery, b.battery),
    stored: l(a.stored, b.stored),
    charge: l(flowA, flowB),
    car: hour >= 12.5 && hour < 14.5,
  };
}
export type Reading = ReturnType<typeof readingAt>;

type Pt = { x: number; y: number };
type Path = { pts: Pt[]; len: number; segs: number[] };
const makePath = (pts: Pt[]): Path => {
  const segs: number[] = [];
  let len = 0;
  for (let i = 1; i < pts.length; i++) {
    const d = Math.hypot(pts[i]!.x - pts[i - 1]!.x, pts[i]!.y - pts[i - 1]!.y);
    segs.push(d);
    len += d;
  }
  return { pts, len, segs };
};
const along = (p: Path, t: number): Pt => {
  let d = clamp(t) * p.len;
  for (let i = 0; i < p.segs.length; i++) {
    const s = p.segs[i]!;
    if (d <= s || i === p.segs.length - 1) {
      const k = s ? d / s : 0;
      const a = p.pts[i]!;
      const b = p.pts[i + 1]!;
      return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
    }
    d -= s;
  }
  return p.pts[p.pts.length - 1]!;
};

// Fixed star field and hill profiles (seeded so server and client agree on nothing random).
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const STARS = Array.from({ length: 160 }, () => ({
  x: rnd(),
  y: rnd() * 0.6,
  r: 0.4 + rnd() * 1.1,
  p: rnd() * 6.28,
}));

export function createDayScene(canvas: HTMLCanvasElement, opts: { reduced: boolean }) {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas unavailable");
  const g: CanvasRenderingContext2D = ctx;
  let W = 0;
  let H = 0;
  let dpr = 1;
  let font = "sans-serif";
  let target = 5;
  let hour = 5;
  let raf = 0;
  let running = false;
  let last = 0;
  let clockT = 0;
  let px = 0;
  let tpx = 0;

  // Layout, recomputed on resize.
  let L = {
    gy: 0, // ground line
    s: 0, // house scale
    hx: 0, // house left
    narrow: false,
  };

  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(1, r.width);
    H = Math.max(1, r.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    font = getComputedStyle(canvas).fontFamily || "sans-serif";
    const narrow = W < 760;
    const s = narrow ? Math.min(W * 0.46, H * 0.19) : Math.min(W * 0.26, H * 0.42);
    L = {
      narrow,
      s,
      gy: narrow ? Math.max(H * 0.5, Math.min(H * 0.7, H - 290)) : H * 0.68,
      hx: narrow ? W * 0.5 - s * 0.5 : W * 0.62 - s * 0.5,
    };
    draw(true);
  }

  // Geometry of the house, in canvas units.
  function house() {
    const { s, gy, hx } = L;
    const wallH = s * 0.52;
    const top = gy - wallH;
    const roofH = s * 0.36;
    const over = s * 0.06;
    // Roof plane seen from the front and a little below: a trapezoid.
    const roof = {
      bl: { x: hx - over, y: top },
      br: { x: hx + s + over, y: top },
      tl: { x: hx + s * 0.14, y: top - roofH },
      tr: { x: hx + s * 0.86, y: top - roofH },
    };
    const battery = { x: hx - s * 0.2, y: gy - s * 0.36, w: s * 0.12, h: s * 0.32 };
    const pole = {
      x: L.narrow ? Math.min(W - 18, hx + s * 1.42) : hx + s * 1.55,
      top: gy - s * 0.95,
    };
    const car = { x: hx - s * 0.95, y: gy, w: s * 0.6 };
    const inverter = { x: hx + s * 0.04, y: gy - s * 0.22 };
    return { wallH, top, roof, battery, pole, car, inverter };
  }

  function paths() {
    const h = house();
    const { s, gy, hx } = L;
    const panelC = { x: (h.roof.tl.x + h.roof.br.x) / 2, y: h.top - s * 0.16 };
    return {
      solar: makePath([
        panelC,
        { x: hx + s * 0.04, y: h.top - s * 0.04 },
        { x: hx + s * 0.04, y: h.inverter.y },
      ]),
      battery: makePath([
        h.inverter,
        { x: h.battery.x + h.battery.w / 2, y: h.inverter.y },
        { x: h.battery.x + h.battery.w / 2, y: h.battery.y + 2 },
      ]),
      home: makePath([
        h.inverter,
        { x: hx + s * 0.5, y: h.inverter.y },
        { x: hx + s * 0.5, y: gy - s * 0.32 },
      ]),
      grid: makePath([
        h.inverter,
        { x: hx + s * 0.96, y: h.inverter.y },
        { x: hx + s * 0.96, y: h.top + s * 0.06 },
        // A drop cable sagging from the eave up to the pole.
        ...Array.from({ length: 9 }, (_, i) => {
          const t = i / 8;
          const a = { x: hx + s * 1.02, y: h.top + s * 0.06 };
          const b = { x: h.pole.x, y: h.pole.top + s * 0.06 };
          return {
            x: a.x + (b.x - a.x) * t,
            y: a.y + (b.y - a.y) * t + Math.sin(Math.PI * t) * s * 0.07,
          };
        }),
      ]),
      car: makePath([
        { x: h.battery.x, y: gy - s * 0.04 },
        { x: h.car.x + h.car.w * 0.95, y: gy - s * 0.04 },
        { x: h.car.x + h.car.w * 0.92, y: gy - s * 0.12 },
      ]),
    };
  }

  const sunElev = (hr: number) => Math.sin((Math.PI * (hr - 6)) / 14); // >0 between 06 and 20

  function sky(hr: number) {
    const e =
      hr >= 6 && hr <= 20 ? sunElev(hr) : -0.4 - 0.6 * Math.sin(Math.PI * (((hr + 4) % 24) / 10));
    const dayK = smooth(0.25, 0.7, e);
    const emberK = smooth(-0.32, 0.05, e) * (1 - dayK);
    const night = 1 - smooth(-0.32, 0.02, e);
    const col = (k: number) =>
      mix(mix(SKY.night[k]!, SKY.ember[k]!, clamp(emberK + dayK)), SKY.day[k]!, dayK);
    return { e, dayK, emberK, night, top: col(0), mid: col(1), hor: col(2) };
  }

  function draw(force = false) {
    void force;
    const r = readingAt(hour);
    const k = sky(hour);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const { gy, s, hx } = L;
    const par = px * (L.narrow ? 6 : 14);

    // Sky.
    const sg = g.createLinearGradient(0, 0, 0, gy);
    sg.addColorStop(0, css(k.top));
    sg.addColorStop(0.55, css(k.mid));
    sg.addColorStop(1, css(k.hor));
    g.fillStyle = sg;
    g.fillRect(0, 0, W, H);

    // Stars.
    if (k.night > 0.02) {
      for (const st of STARS) {
        const tw = opts.reduced ? 0.8 : 0.6 + 0.4 * Math.sin(clockT * 1.3 + st.p);
        g.fillStyle = `rgba(255,240,225,${(k.night * tw * 0.8).toFixed(3)})`;
        g.beginPath();
        g.arc(st.x * W - par * 0.3, st.y * gy, st.r, 0, 6.283);
        g.fill();
      }
    }

    // Sun on its arc (06:00 to 20:00), and a pale moon at night.
    // On wide screens the arc stays right of the copy column.
    const arcW = L.narrow ? W * 0.9 : W * 0.58;
    const arcX0 = L.narrow ? W * 0.05 : W * 0.38;
    const arcH = L.narrow ? s * 1.25 : gy * 0.78;
    const sunT = (hour - 6) / 14;
    if (sunT > -0.08 && sunT < 1.08) {
      const sx = arcX0 + sunT * arcW - par * 0.5;
      const sy = gy - Math.sin(Math.PI * clamp(sunT, -0.1, 1.1)) * arcH + s * 0.05;
      const rad = s * 0.075;
      const glow = g.createRadialGradient(sx, sy, 0, sx, sy, rad * 9);
      glow.addColorStop(0, css(mix(AMBER, [255, 255, 240], k.dayK), 0.55));
      glow.addColorStop(0.25, css(ACCENT, 0.18));
      glow.addColorStop(1, css(ACCENT, 0));
      g.fillStyle = glow;
      g.fillRect(0, 0, W, gy);
      g.fillStyle = css(mix(hex("#ffd6a0"), [255, 250, 236], k.dayK));
      g.beginPath();
      g.arc(sx, sy, rad, 0, 6.283);
      g.fill();
    }
    if (k.night > 0.05) {
      const mt = ((hour + 4) % 24) / 10; // 20:00 → 06:00
      const mx = arcX0 + (1 - mt) * arcW;
      const my = gy * 0.55 - Math.sin(Math.PI * clamp(mt)) * gy * 0.35;
      g.fillStyle = `rgba(240,232,220,${(k.night * 0.75).toFixed(3)})`;
      g.beginPath();
      g.arc(mx, my, s * 0.04, 0, 6.283);
      g.fill();
      g.fillStyle = css(k.top);
      g.beginPath();
      g.arc(mx + s * 0.016, my - s * 0.01, s * 0.036, 0, 6.283);
      g.fill();
    }

    // Hills, two layers, rim-lit by the horizon.
    const hill = (base: number, amp: number, f: number, off: number, colr: RGB, shift: number) => {
      g.fillStyle = css(colr);
      g.beginPath();
      g.moveTo(0, H);
      for (let x = 0; x <= W + 8; x += 8) {
        const xx = x + shift;
        const y =
          base - amp * (0.6 * Math.sin(xx * f + off) + 0.4 * Math.sin(xx * f * 2.3 + off * 1.7));
        g.lineTo(x, y);
      }
      g.lineTo(W, H);
      g.closePath();
      g.fill();
    };
    hill(
      gy - s * 0.18,
      s * 0.12,
      0.004,
      1.2,
      mix(hex("#140c0d"), k.hor, 0.16 + k.dayK * 0.1),
      par * 0.4,
    );
    hill(gy + 2, s * 0.06, 0.007, 4.1, mix(hex("#0c0809"), k.mid, 0.12), par * 0.7);
    g.fillStyle = "#0a0a0c";
    g.fillRect(0, gy + s * 0.04, W, H);
    const ground = g.createLinearGradient(0, gy - 4, 0, gy + s * 0.2);
    ground.addColorStop(0, css(mix(hex("#140d0d"), k.hor, 0.12)));
    ground.addColorStop(1, "#0a0a0c");
    g.fillStyle = ground;
    g.fillRect(0, gy - 2, W, s * 0.22);

    const h = house();
    const P = paths();
    const wallCol = mix(hex("#17131a"), k.hor, 0.08 + 0.1 * k.dayK);
    const lit = clamp(k.night * 0.9 + (1 - k.dayK) * 0.3);

    // Pole and cables (drawn first so the house overlaps them).
    g.strokeStyle = css(mix(hex("#2a2226"), k.hor, 0.2));
    g.lineWidth = Math.max(2, s * 0.018);
    g.beginPath();
    g.moveTo(h.pole.x, gy + s * 0.02);
    g.lineTo(h.pole.x, h.pole.top);
    g.moveTo(h.pole.x - s * 0.08, h.pole.top + s * 0.06);
    g.lineTo(h.pole.x + s * 0.08, h.pole.top + s * 0.06);
    g.stroke();

    // House body.
    g.fillStyle = css(wallCol);
    g.fillRect(hx, h.top, s, h.wallH);
    // Windows light up with the evening load.
    const winK = clamp(lit * (0.35 + r.home / 4));
    const win = (x: number, y: number, w: number, hh: number) => {
      g.fillStyle = css(mix(hex("#0d0b0e"), WINDOW, winK * 0.85));
      g.fillRect(x, y, w, hh);
      if (winK > 0.05) {
        const wg = g.createRadialGradient(x + w / 2, y + hh / 2, 0, x + w / 2, y + hh / 2, w * 2.2);
        wg.addColorStop(0, css(WINDOW, winK * 0.25));
        wg.addColorStop(1, css(WINDOW, 0));
        g.fillStyle = wg;
        g.fillRect(x - w * 2, y - hh * 2, w * 5, hh * 5);
      }
    };
    win(hx + s * 0.12, h.top + s * 0.1, s * 0.16, s * 0.14);
    win(hx + s * 0.42, h.top + s * 0.1, s * 0.16, s * 0.14);
    win(hx + s * 0.72, h.top + s * 0.1, s * 0.16, s * 0.14);
    win(hx + s * 0.72, h.top + s * 0.31, s * 0.16, s * 0.14);
    // Door.
    g.fillStyle = css(mix(wallCol, [0, 0, 0], 0.45));
    g.fillRect(hx + s * 0.44, gy - s * 0.24, s * 0.13, s * 0.24);

    // Roof and the panel array; cells brighten with output, a glint tracks the sun.
    const R = h.roof;
    g.fillStyle = css(mix(hex("#100d10"), k.hor, 0.1));
    g.beginPath();
    g.moveTo(R.bl.x, R.bl.y);
    g.lineTo(R.br.x, R.br.y);
    g.lineTo(R.tr.x, R.tr.y);
    g.lineTo(R.tl.x, R.tl.y);
    g.closePath();
    g.fill();
    const rows = 3;
    const cols = 7;
    const out = clamp(r.solar / 5.6);
    const glintU = clamp((hour - 6) / 14);
    const quad = (u: number, v: number): Pt => {
      // u across, v up the roof
      const lx = R.bl.x + (R.tl.x - R.bl.x) * v;
      const rx = R.br.x + (R.tr.x - R.br.x) * v;
      return { x: lx + (rx - lx) * u, y: R.bl.y + (R.tl.y - R.bl.y) * v };
    };
    for (let rI = 0; rI < rows; rI++) {
      for (let c = 0; c < cols; c++) {
        const u0 = 0.1 + (c / cols) * 0.8 + 0.006;
        const u1 = 0.1 + ((c + 1) / cols) * 0.8 - 0.006;
        const v0 = 0.12 + (rI / rows) * 0.74 + 0.02;
        const v1 = 0.12 + ((rI + 1) / rows) * 0.74 - 0.02;
        const a = quad(u0, v0);
        const b = quad(u1, v0);
        const cc = quad(u1, v1);
        const d = quad(u0, v1);
        const glint = Math.exp(-(((u0 + u1) / 2 - glintU) ** 2) * 40) * out;
        const base = mix(hex("#141a2c"), hex("#3a4a7a"), out * 0.6);
        g.fillStyle = css(mix(base, AMBER, glint * 0.75));
        g.beginPath();
        g.moveTo(a.x, a.y);
        g.lineTo(b.x, b.y);
        g.lineTo(cc.x, cc.y);
        g.lineTo(d.x, d.y);
        g.closePath();
        g.fill();
      }
    }

    // Battery on the wall: fill level and a glow that breathes with the flow.
    const B = h.battery;
    g.fillStyle = "#1d1a1f";
    roundRect(B.x, B.y, B.w, B.h, B.w * 0.25);
    g.fill();
    const lvl = clamp(r.battery / 100);
    const inset = B.w * 0.16;
    const fh = (B.h - inset * 2) * lvl;
    g.save();
    roundRect(B.x + inset, B.y + inset, B.w - inset * 2, B.h - inset * 2, B.w * 0.14);
    g.clip();
    const bg2 = g.createLinearGradient(0, B.y + B.h, 0, B.y);
    bg2.addColorStop(0, css(hex("#b8322a")));
    bg2.addColorStop(1, css(ACCENT));
    g.fillStyle = bg2;
    g.fillRect(B.x, B.y + B.h - inset - fh, B.w, fh);
    g.restore();
    const bGlow = g.createRadialGradient(
      B.x + B.w / 2,
      B.y + B.h / 2,
      0,
      B.x + B.w / 2,
      B.y + B.h / 2,
      s * 0.4,
    );
    bGlow.addColorStop(0, css(ACCENT, 0.12 + 0.18 * clamp(Math.abs(r.charge) / 5)));
    bGlow.addColorStop(1, css(ACCENT, 0));
    g.fillStyle = bGlow;
    g.fillRect(B.x - s * 0.4, B.y - s * 0.4, B.w + s * 0.8, B.h + s * 0.8);

    // Car on the drive, a simple silhouette.
    const C = h.car;
    g.fillStyle = css(mix(hex("#121014"), k.hor, 0.06));
    g.beginPath();
    g.moveTo(C.x, gy - s * 0.04);
    g.lineTo(C.x + C.w * 0.04, gy - s * 0.12);
    g.lineTo(C.x + C.w * 0.26, gy - s * 0.13);
    g.lineTo(C.x + C.w * 0.4, gy - s * 0.21);
    g.lineTo(C.x + C.w * 0.74, gy - s * 0.21);
    g.lineTo(C.x + C.w * 0.9, gy - s * 0.13);
    g.lineTo(C.x + C.w, gy - s * 0.11);
    g.lineTo(C.x + C.w, gy - s * 0.04);
    g.closePath();
    g.fill();
    g.fillStyle = "#0a0a0c";
    for (const wx of [0.22, 0.78]) {
      g.beginPath();
      g.arc(C.x + C.w * wx, gy - s * 0.035, s * 0.045, 0, 6.283);
      g.fill();
    }

    // Cables, then the energy running along them.
    const cable = (p: Path, on: number) => {
      g.strokeStyle = css(mix(hex("#2b2329"), ACCENT, on * 0.35), 0.9);
      g.lineWidth = Math.max(1.2, s * 0.008);
      g.beginPath();
      p.pts.forEach((q, i) => (i ? g.lineTo(q.x, q.y) : g.moveTo(q.x, q.y)));
      g.stroke();
    };
    const flow = (p: Path, kw: number, colr: RGB) => {
      const mag = Math.abs(kw);
      if (mag < 0.06) return;
      const n = Math.min(14, Math.ceil((p.len / s) * (2 + mag * 2.2)));
      const speed = 0.18 + mag * 0.05;
      for (let i = 0; i < n; i++) {
        let t = (i / n + (opts.reduced ? 0 : clockT * speed * (s / p.len))) % 1;
        if (kw < 0) t = 1 - t;
        const q = along(p, t);
        const rr = Math.max(1.6, s * 0.012) * (0.8 + Math.min(1, mag / 4) * 0.6);
        const gl = g.createRadialGradient(q.x, q.y, 0, q.x, q.y, rr * 4);
        gl.addColorStop(0, css(colr, 0.9));
        gl.addColorStop(1, css(colr, 0));
        g.fillStyle = gl;
        g.fillRect(q.x - rr * 4, q.y - rr * 4, rr * 8, rr * 8);
        g.fillStyle = css(mix(colr, [255, 255, 255], 0.5));
        g.beginPath();
        g.arc(q.x, q.y, rr * 0.7, 0, 6.283);
        g.fill();
      }
    };
    cable(P.solar, out);
    cable(P.battery, clamp(Math.abs(r.charge) / 4));
    cable(P.home, 0.4);
    cable(P.grid, clamp(Math.abs(r.grid) / 3));
    if (r.car) cable(P.car, 1);
    flow(P.solar, r.solar, AMBER);
    flow(P.battery, r.charge, ACCENT);
    flow(P.home, r.home, hex("#ffd2a8"));
    flow(P.grid, r.grid, r.grid > 0 ? AMBER : hex("#c9c4d6"));
    if (r.car) flow(P.car, 2.2, ACCENT);

    // Labels next to the parts, in the page's font.
    g.font = `600 ${Math.round(clamp(s * 0.05, 11, 14))}px ${font}`;
    g.fillStyle = "rgba(244,244,243,0.78)";
    g.textAlign = "center";
    g.fillText("Battery", B.x + B.w / 2, B.y - s * 0.04);
    g.fillText("Grid", h.pole.x, h.pole.top - s * 0.04);
    g.fillText("Panels", (R.tl.x + R.tr.x) / 2, R.tl.y - s * 0.05);
    if (!L.narrow) g.fillText(r.car ? "Car, charging" : "Car", C.x + C.w / 2, gy - s * 0.27);
  }

  function roundRect(x: number, y: number, w: number, h: number, r: number) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }

  function frame(now: number) {
    raf = 0;
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    clockT += dt;
    if (opts.reduced) hour = target;
    else {
      // Ease toward the scrolled hour; take the short way round midnight.
      let d = target - hour;
      if (d > 12) d -= 24;
      if (d < -12) d += 24;
      hour = (hour + d * Math.min(1, dt * 7) + 24) % 24;
    }
    px += (tpx - px) * Math.min(1, dt * 4);
    draw();
    if (running && !opts.reduced) raf = requestAnimationFrame(frame);
  }

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  return {
    setHour(h: number) {
      target = h;
      if (opts.reduced || !running) {
        hour = h;
        draw();
      }
    },
    pointer(x: number) {
      tpx = x;
    },
    start() {
      if (running) return;
      running = true;
      last = 0;
      if (!raf) raf = requestAnimationFrame(frame);
    },
    stop() {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    },
    dispose() {
      this.stop();
      ro.disconnect();
    },
  };
}
export type DayScene = ReturnType<typeof createDayScene>;
