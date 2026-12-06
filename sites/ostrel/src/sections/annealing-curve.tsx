import { content } from "../content/site";

const W = 800;
const HGT = 340;
const PAD = { l: 64, r: 16, t: 20, b: 40 };
const HOURS = 80;
const TMAX = 1500;
/** Label offsets so neighbouring steps (lehr/anneal, cool/test) don't collide. */
const LABEL_DY = [-12, -14, 26, -36, -14];
const x = (h: number) => PAD.l + (h / HOURS) * (W - PAD.l - PAD.r);
const y = (t: number) => PAD.t + (1 - t / TMAX) * (HGT - PAD.t - PAD.b);

/**
 * The annealing schedule drawn as the chart it is: temperature against hours. The steps of
 * making a tile sit on the curve where they happen. Hot glass in amber, the rest in sea-glass.
 */
export function AnnealingCurve() {
  const m = content.made;
  const path = [
    `M${x(0)},${y(1450)}`,
    `C${x(0.5)},${y(1450)} ${x(0.6)},${y(600)} ${x(2)},${y(540)}`,
    `L${x(14)},${y(540)}`,
    `C${x(30)},${y(540)} ${x(55)},${y(120)} ${x(72)},${y(30)}`,
    `L${x(80)},${y(20)}`,
  ].join(" ");
  return (
    <figure>
      <div className="relative overflow-x-auto">
        <svg
          viewBox={`0 0 ${W} ${HGT}`}
          role="img"
          aria-label={m.curveLabel}
          className="w-full min-w-[36rem]"
        >
          <defs>
            <linearGradient id="ostrel-heat" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="var(--site-hot)" />
              <stop offset="0.06" stopColor="var(--site-hot)" />
              <stop offset="0.2" stopColor="var(--site-accent)" />
            </linearGradient>
            <linearGradient id="ostrel-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--site-accent)" stopOpacity="0.16" />
              <stop offset="1" stopColor="var(--site-accent)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0, 500, 1000, 1500].map((t) => (
            <g key={t}>
              <line x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)} stroke="var(--site-line)" />
              <text
                x={PAD.l - 10}
                y={y(t) + 4}
                textAnchor="end"
                fontSize="12"
                fill="var(--site-muted)"
              >
                {t.toLocaleString("en-GB")} °C
              </text>
            </g>
          ))}
          {[0, 12, 24, 36, 48, 60, 72].map((h) => (
            <text
              key={h}
              x={x(h)}
              y={HGT - 14}
              textAnchor="middle"
              fontSize="12"
              fill="var(--site-muted)"
            >
              {h} h
            </text>
          ))}
          <path d={`${path} L${x(80)},${y(0)} L${x(0)},${y(0)} Z`} fill="url(#ostrel-fill)" />
          <path d={path} fill="none" stroke="url(#ostrel-heat)" strokeWidth="2.5" />
          {m.steps.map((s, i) => (
            <g key={s.title}>
              <circle
                cx={x(s.at)}
                cy={y(s.temp)}
                r="5"
                fill="var(--site-bg)"
                stroke={s.temp > 1000 ? "var(--site-hot)" : "var(--site-accent)"}
                strokeWidth="2"
              />
              <text
                x={x(s.at) + (s.at > 70 ? -10 : 10)}
                y={y(s.temp) + LABEL_DY[i]!}
                textAnchor={s.at > 70 ? "end" : "start"}
                fontSize="14"
                fontWeight="600"
                fill="var(--site-fg)"
              >
                {s.title}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <ol className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
        {m.steps.map((s) => (
          <li key={s.title} className="border-line border-t pt-4">
            <p className="t-fig text-muted text-[13px]">
              Hour {s.at},{" "}
              <span className={s.temp > 1000 ? "text-hot" : ""}>
                {s.temp.toLocaleString("en-GB")} °C
              </span>
            </p>
            <h3 className="mt-1 text-[1.05rem] font-semibold">{s.title}</h3>
            <p className="text-muted mt-1 text-[15px]">{s.text}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
