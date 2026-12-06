"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useReducedMotion } from "@modulo/core/client";
import Counter from "../vendor/react-bits/Counter";
import SloshGauge from "../vendor/react-bits/SloshGauge";
import { DAY, clock, phaseAt } from "../lib/day-model";

const W = 960;
const H = 200;
const MAX_KW = 6;
const x = (i: number) => (i / (DAY.length - 1)) * W;
const y = (kw: number) => H - (kw / MAX_KW) * (H - 12);
const solarPath = `M0,${H} ${DAY.map((s, i) => `L${x(i).toFixed(1)},${y(s.solar).toFixed(1)}`).join(" ")} L${W},${H} Z`;
const homePath = DAY.map(
  (s, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(s.home).toFixed(1)}`,
).join(" ");

/**
 * "A day on one battery": drag (or play) through a simulated June day. The battery is a
 * SloshGauge (React Bits) that tilts as it fills; readings roll on Counters (React Bits).
 */
export function DayExplorer() {
  const [index, setIndex] = useState(80); // 20:00, evening: the battery is doing its job
  const [playing, setPlaying] = useState(false);
  const reduced = useReducedMotion();
  const raf = useRef(0);
  const id = useId();
  const step = DAY[index]!;

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    let acc = 0;
    const tick = (now: number) => {
      acc += now - last;
      last = now;
      const every = reduced ? 600 : 110; // ms per 15 minutes
      if (acc >= every) {
        acc = 0;
        setIndex((i) => {
          if (i >= DAY.length - 1) {
            setPlaying(false);
            return i;
          }
          return i + 1;
        });
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [playing, reduced]);

  const gridLabel =
    step.grid > 0.05 ? "Selling to the grid" : step.grid < -0.05 ? "Buying from the grid" : "Grid";
  const reading = (label: string, value: number, unit: string, tone = "text-fg") => (
    <div className="border-line border-t pt-3">
      <dt className="text-muted text-[14px]">{label}</dt>
      <dd className={`mt-1 flex items-baseline gap-1.5 ${tone}`}>
        <Counter value={value} decimals={1} fontSize={34} fontWeight={600} tabular />
        <span className="text-muted text-[15px]">{unit}</span>
      </dd>
    </div>
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-16">
      <div className="flex items-end gap-6">
        <SloshGauge
          value={Math.round(step.battery)}
          showValue={false}
          liquidColor="#f0743e"
          glassColor="#1a1a1e"
          width={112}
          height={260}
          radius={24}
          ticks={4}
          ariaLabel="Battery charge"
          className="ring-line ring-1"
        />
        <div>
          <p className="text-muted text-[14px]">Battery</p>
          <p className="flex items-baseline gap-1">
            <Counter value={Math.round(step.battery)} fontSize={56} fontWeight={650} tabular />
            <span className="text-muted text-[20px]">%</span>
          </p>
          <p className="text-muted mt-1 text-[14px] tabular-nums">
            {step.stored.toFixed(1)} of 20 kWh
          </p>
        </div>
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-[clamp(2.25rem,5vw,3.5rem)] leading-none font-semibold tracking-tight tabular-nums">
            {clock(step.hour)}
          </p>
          <button
            type="button"
            onClick={() => {
              if (index >= DAY.length - 1) setIndex(0);
              setPlaying((p) => !p);
            }}
            className="glass text-fg hover:border-fg/25 h-10 rounded-full px-4 text-[14px] font-medium transition-colors"
            aria-pressed={playing}
          >
            {playing ? "Pause" : index >= DAY.length - 1 ? "Play the day again" : "Play the day"}
          </button>
        </div>

        <div className="relative mt-6">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            className="block h-32 w-full sm:h-40"
            aria-hidden
          >
            <path d={solarPath} fill="#c99a3c" fillOpacity={0.28} />
            <path
              d={homePath}
              fill="none"
              stroke="#f4f4f3"
              strokeOpacity={0.7}
              strokeWidth={2}
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1={x(index)}
              x2={x(index)}
              y1={0}
              y2={H}
              stroke="#f0743e"
              strokeWidth={2}
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <label htmlFor={id} className="sr-only">
            Time of day
          </label>
          <input
            id={id}
            type="range"
            min={0}
            max={DAY.length - 1}
            value={index}
            onChange={(e) => {
              setPlaying(false);
              setIndex(Number(e.target.value));
            }}
            aria-valuetext={`${clock(step.hour)}, battery ${Math.round(step.battery)} percent`}
            className="kl-range mt-3 w-full"
          />
          <div
            className="text-muted mt-1 flex justify-between text-[13px] tabular-nums"
            aria-hidden
          >
            <span>00:00</span>
            <span>06:00</span>
            <span>12:00</span>
            <span>18:00</span>
            <span>24:00</span>
          </div>
          <p className="text-muted mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[13px]">
            <span className="flex items-center gap-2">
              <span aria-hidden className="bg-ember-amber/40 inline-block h-2.5 w-4 rounded-sm" />{" "}
              Solar
            </span>
            <span className="flex items-center gap-2">
              <span aria-hidden className="bg-fg/70 inline-block h-0.5 w-4" /> Home use
            </span>
          </p>
        </div>

        <dl className="mt-8 grid grid-cols-3 gap-x-6">
          {reading("Panels", step.solar, "kW")}
          {reading("Home", step.home, "kW")}
          {reading(
            gridLabel,
            Math.abs(step.grid),
            "kW",
            step.grid > 0.05 ? "text-accent" : "text-fg",
          )}
        </dl>
        <p className="mt-6 max-w-[40rem] text-[17px] leading-relaxed" aria-live="polite">
          {phaseAt(step.hour)}
        </p>
      </div>
    </div>
  );
}
