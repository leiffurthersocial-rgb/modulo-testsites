"use client";

import { useEffect, useId, useRef } from "react";
import { DAY, clock, phaseAt } from "../lib/day-model";
import type { DayScene } from "./day-scene/scene";
import { readingAt } from "./day-scene/scene";

const START = 5; // the scroll starts before dawn and ends at 05:00 the next morning
const W = 960;
const H = 120;
const MAX_KW = 6;
const x = (i: number) => (i / (DAY.length - 1)) * W;
const y = (kw: number) => H - (kw / MAX_KW) * (H - 8);
const solarPath = `M0,${H} ${DAY.map((s, i) => `L${x(i).toFixed(1)},${y(s.solar).toFixed(1)}`).join(" ")} L${W},${H} Z`;
const homePath = DAY.map(
  (s, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(s.home).toFixed(1)}`,
).join(" ");

const hourAt = (p: number) => (START + p * 24) % 24;

/**
 * "A day on one battery", scroll-driven. The section is tall; inside it the scene is sticky,
 * and scrolling runs the clock through 24 hours. The range input under the readings is the
 * same clock for keyboard and screen-reader users: moving it scrolls the page to that hour.
 * Readings are written straight to the DOM (data-ro) so scrolling never re-renders React.
 */
export function DayScroll({ title, intro }: { title: string; intro: string }) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const id = useId();

  useEffect(() => {
    const sec = section.current;
    const cv = canvas.current;
    const input = range.current;
    if (!sec || !cv || !input) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ro = new Map<string, HTMLElement>();
    sec.querySelectorAll<HTMLElement>("[data-ro]").forEach((el) => ro.set(el.dataset.ro!, el));
    const set = (k: string, v: string) => {
      const el = ro.get(k);
      if (el && el.textContent !== v) el.textContent = v;
    };
    let scene: DayScene | null = null;
    let disposed = false;
    let visible = false;
    let lastPhase = "";

    const progress = () => {
      const r = sec.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      return span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
    };
    const update = () => {
      const p = progress();
      const hr = hourAt(p);
      scene?.setHour(hr);
      const r = readingAt(hr);
      set("clock", clock(Math.floor(hr * 4) / 4));
      set("battery", String(Math.round(r.battery)));
      set("stored", r.stored.toFixed(1));
      set("solar", r.solar.toFixed(1));
      set("home", r.home.toFixed(1));
      set("grid", Math.abs(r.grid).toFixed(1));
      set(
        "gridLabel",
        r.grid > 0.05 ? "Selling to the grid" : r.grid < -0.05 ? "Buying from the grid" : "Grid",
      );
      const phase = phaseAt(hr);
      if (phase !== lastPhase) {
        lastPhase = phase;
        set("phase", phase);
      }
      const cursor = ro.get("cursor");
      if (cursor) cursor.style.transform = `translateX(${((hr / 24) * 100).toFixed(2)}cqw)`;
      if (document.activeElement !== input) input.value = String(Math.round(hr * 4) % 96);
      input.setAttribute(
        "aria-valuetext",
        `${clock(Math.floor(hr * 4) / 4)}, battery ${Math.round(r.battery)} percent`,
      );
    };

    const onScroll = () => {
      if (visible) update();
    };
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      if (visible && !document.hidden) {
        update();
        scene?.start();
      } else scene?.stop();
    });
    io.observe(sec);
    const onVis = () => (document.hidden || !visible ? scene?.stop() : scene?.start());
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const onMove = (e: PointerEvent) => scene?.pointer((e.clientX / window.innerWidth) * 2 - 1);
    sec.addEventListener("pointermove", onMove);

    import("./day-scene/scene").then(({ createDayScene }) => {
      if (disposed) return;
      scene = createDayScene(cv, { reduced });
      update();
      if (visible && !document.hidden) scene.start();
      cv.dataset.ready = "1";
    });

    update();
    return () => {
      disposed = true;
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      sec.removeEventListener("pointermove", onMove);
      scene?.dispose();
    };
  }, []);

  const scrollTo = (v: number) => {
    const sec = section.current;
    if (!sec) return;
    const top = sec.getBoundingClientRect().top + window.scrollY;
    const span = sec.offsetHeight - window.innerHeight;
    const p = ((((v / 4 - START) % 24) + 24) % 24) / 24;
    window.scrollTo({ top: top + p * span, behavior: "instant" });
  };

  const r0 = readingAt(START);
  const reading = (label: string, key: string, value: string, unit: string, labelKey?: string) => (
    <div className="border-fg/15 border-t pt-2">
      <dt className="text-fg/70 text-[13px]" data-ro={labelKey}>
        {label}
      </dt>
      <dd className="mt-0.5 flex items-baseline gap-1 tabular-nums">
        <span
          data-ro={key}
          className="text-[clamp(1.25rem,2.4vw,1.75rem)] font-semibold tracking-tight"
        >
          {value}
        </span>
        <span className="text-fg/70 text-[13px]">{unit}</span>
      </dd>
    </div>
  );

  return (
    <section
      ref={section}
      id="day"
      aria-labelledby="day-title"
      className="relative h-[420vh] scroll-mt-0 motion-reduce:h-[300vh]"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <canvas
          ref={canvas}
          role="img"
          aria-label="A house with solar panels and a wall battery over one day: the sun crosses the sky, the panels charge the battery, and the house runs on it through the evening."
          className="bg-bg absolute inset-0 h-full w-full"
        />
        {/* Darken behind the copy and readings so they stay AA over any sky. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(10_10_12/0.85)_0%,rgb(10_10_12/0.55)_32%,rgb(10_10_12/0)_46%,rgb(10_10_12/0)_72%,rgb(10_10_12/0.94)_82%)] lg:bg-[linear-gradient(90deg,rgb(10_10_12/0.86)_0%,rgb(10_10_12/0.5)_30%,rgb(10_10_12/0)_48%),linear-gradient(180deg,rgb(10_10_12/0)_70%,rgb(10_10_12/0.9)_100%)]"
        />
        <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-between px-5 pt-24 pb-6 sm:pb-8">
          <div className="max-w-[26rem]">
            <h2
              id="day-title"
              className="text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance"
            >
              {title}
            </h2>
            <p className="text-fg/80 mt-4 text-[15px] leading-relaxed max-sm:sr-only sm:text-[16px]">
              {intro}
            </p>
            <p
              data-ro="clock"
              className="mt-6 text-[clamp(2.75rem,7vw,5rem)] leading-none font-semibold tracking-[-0.04em] tabular-nums max-sm:mt-4"
            >
              {clock(START)}
            </p>
            <p
              data-ro="phase"
              className="text-fg/90 mt-3 min-h-[4.5em] text-[15px] leading-relaxed max-sm:min-h-[3em] max-sm:text-[14px] sm:text-[17px]"
            >
              {phaseAt(START)}
            </p>
          </div>

          <div>
            <dl className="grid grid-cols-4 gap-x-4 sm:gap-x-8 lg:max-w-[44rem]">
              {reading("Battery", "battery", String(Math.round(r0.battery)), "%")}
              {reading("Panels", "solar", r0.solar.toFixed(1), "kW")}
              {reading("Home", "home", r0.home.toFixed(1), "kW")}
              {reading("Grid", "grid", Math.abs(r0.grid).toFixed(1), "kW", "gridLabel")}
            </dl>
            <p className="text-fg/70 mt-1 text-[13px] tabular-nums">
              <span data-ro="stored">{r0.stored.toFixed(1)}</span> of 20 kWh stored
            </p>
            <div className="[container-type:inline-size] relative mt-4">
              <svg
                viewBox={`0 0 ${W} ${H}`}
                preserveAspectRatio="none"
                className="block h-12 w-full sm:h-16"
                aria-hidden
              >
                <path d={solarPath} fill="#c99a3c" fillOpacity={0.3} />
                <path
                  d={homePath}
                  fill="none"
                  stroke="#f4f4f3"
                  strokeOpacity={0.6}
                  strokeWidth={1.5}
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <span
                aria-hidden
                data-ro="cursor"
                className="bg-accent absolute top-0 left-0 h-12 w-0.5 sm:h-16"
                style={{ transform: `translateX(${((START / 24) * 100).toFixed(2)}cqw)` }}
              />
              <label htmlFor={id} className="sr-only">
                Time of day
              </label>
              <input
                ref={range}
                id={id}
                type="range"
                min={0}
                max={95}
                defaultValue={START * 4}
                onChange={(e) => scrollTo(Number(e.target.value))}
                className="kl-range mt-2 w-full"
              />
              <div
                className="text-fg/60 mt-1 flex justify-between text-[12px] tabular-nums"
                aria-hidden
              >
                <span>00:00</span>
                <span>06:00</span>
                <span>12:00</span>
                <span>18:00</span>
                <span>24:00</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
