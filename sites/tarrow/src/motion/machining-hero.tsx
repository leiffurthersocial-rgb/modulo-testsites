"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import poster from "../../assets/hero-poster.jpg";
import { formatTime, PROGRAM } from "../lib/toolpath";
import type { MachiningScene, Readout } from "./machining/scene";

const fmt = (v: number) => `${v < 0 ? "−" : "+"}${Math.abs(v).toFixed(3)}`;
const group = (n: number) => n.toLocaleString("en-GB").replace(/,/g, " ");

/**
 * The hero stage: the LC-40 lens cell machined live from its CNC program (three.js, loaded on
 * demand). Under it sits a still of the finished part, so the first paint is never empty and a
 * browser without WebGL still gets the picture. The readout beside it is driven by the same
 * simulation, written straight to the DOM at 20 Hz so React doesn't re-render every frame.
 * Reduced motion: the finished part, no tool, no chips, no orbit.
 */
export function MachiningHero() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const scene = useRef<MachiningScene | null>(null);
  const [live, setLive] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [done, setDone] = useState(false);
  const [timing, setTiming] = useState<{ total: number; speed: number } | null>(null);
  const playingRef = useRef(true);
  const visible = useRef(false);

  useEffect(() => {
    const el = canvas.current;
    const host = stage.current;
    if (!el || !host) return;
    let disposed = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const o: Record<string, HTMLElement> = {};
    host.querySelectorAll<HTMLElement>("[data-ro]").forEach((n) => {
      o[n.dataset.ro!] = n;
    });
    const write = (r: Readout) => {
      const op = PROGRAM[r.op]!;
      if (o.x) o.x.textContent = fmt(r.x);
      if (o.y) o.y.textContent = fmt(r.y);
      if (o.z) o.z.textContent = fmt(r.z);
      if (o.s) o.s.textContent = r.spinning ? group(op.rpm) : "0";
      if (o.f) o.f.textContent = r.spinning ? group(op.feed) : "0";
      if (o.op) o.op.textContent = r.done ? "M30  Program end" : op.label;
      if (o.tool) o.tool.textContent = op.tool.name;
      if (o.time) o.time.textContent = formatTime(r.machineSeconds);
      if (o.bar) o.bar.style.transform = `scaleX(${r.progress})`;
    };

    let io: IntersectionObserver | null = null;
    const sync = () => {
      const s = scene.current;
      if (!s) return;
      if (visible.current && playingRef.current && !document.hidden) s.start();
      else s.stop();
    };

    import("./machining/scene")
      .then(({ createMachiningScene }) => {
        if (disposed) return;
        const s = createMachiningScene(el, {
          reduced,
          hdr: "/s/tarrow/workshop_1k.hdr",
          onReadout: write,
          onFirstFrame: () => setLive(true),
          onDone: () => setDone(true),
        });
        scene.current = s;
        setTiming({ total: s.total, speed: s.speed });
        if (reduced) {
          setDone(true);
          setPlaying(false);
          playingRef.current = false;
          setLive(true);
          return;
        }
        io = new IntersectionObserver(
          ([e]) => {
            visible.current = !!e?.isIntersecting;
            sync();
          },
          { threshold: 0.05 },
        );
        io.observe(host);
      })
      .catch(() => {
        /* No WebGL: the still stays. */
      });

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      scene.current?.setPointer(
        ((e.clientX - r.left) / r.width) * 2 - 1,
        ((e.clientY - r.top) / r.height) * 2 - 1,
      );
    };
    host.addEventListener("pointermove", onMove);
    document.addEventListener("visibilitychange", sync);

    return () => {
      disposed = true;
      io?.disconnect();
      host.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", sync);
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  const toggle = () => {
    const next = !playingRef.current;
    playingRef.current = next;
    setPlaying(next);
    if (next) scene.current?.start();
    else scene.current?.stop();
  };

  const again = () => {
    scene.current?.restart();
    setDone(false);
    playingRef.current = true;
    setPlaying(true);
    scene.current?.start();
  };

  return (
    <div ref={stage} className="absolute inset-0 max-lg:static max-lg:contents">
      {/* Stage */}
      <div className="max-lg:relative max-lg:order-2 max-lg:aspect-[5/4] lg:absolute lg:inset-0">
        <Image
          src={poster}
          alt=""
          fill
          priority
          sizes="100vw"
          className={`object-cover transition-opacity duration-700 lg:object-[70%_50%] ${live ? "opacity-0" : "opacity-100"}`}
        />
        <canvas
          ref={canvas}
          role="img"
          aria-label="A block of aluminium in a vise being machined into the LC-40 lens cell: the top is faced, the outside cut round, the bore and lens seat milled, and three small holes drilled."
          className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${live ? "opacity-100" : "opacity-0"}`}
        />
      </div>

      {/* Readout, like the controller on the machine */}
      <aside
        aria-label="Machine readout"
        className="border-enclosure-line bg-enclosure/80 text-enclosure-fg z-10 w-full rounded-[4px] border p-4 text-[13px] backdrop-blur-sm max-lg:order-3 max-lg:mt-4 lg:absolute lg:right-[clamp(1rem,3vw,2.5rem)] lg:bottom-[clamp(1rem,3vw,2.5rem)] lg:w-[21rem]"
      >
        <div className="flex items-baseline justify-between gap-3">
          <span data-ro="op" className="font-semibold">
            {PROGRAM[0]!.label}
          </span>
          <span className="text-enclosure-muted t-fig">LC-40</span>
        </div>
        <span data-ro="tool" className="text-enclosure-muted mt-0.5 block">
          {PROGRAM[0]!.tool.name}
        </span>
        <dl className="t-fig mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-0.5 text-[15px]">
          {(["x", "y", "z"] as const).map((a) => (
            <div key={a} className="contents">
              <dt className="text-enclosure-muted uppercase">{a}</dt>
              <dd data-ro={a} className="text-right font-medium">
                {a === "z" ? "+36.000" : "+0.000"}
              </dd>
            </div>
          ))}
          <dt className="text-enclosure-muted mt-2">Spindle</dt>
          <dd className="mt-2 text-right">
            <span data-ro="s">0</span> rpm
          </dd>
          <dt className="text-enclosure-muted">Feed</dt>
          <dd className="text-right">
            <span data-ro="f">0</span> mm/min
          </dd>
        </dl>
        <div className="bg-enclosure-line mt-3 h-[3px] overflow-hidden rounded-full">
          <div data-ro="bar" className="bg-enclosure-fg h-full origin-left scale-x-0" />
        </div>
        <p className="text-enclosure-muted mt-2">
          Machine time{" "}
          <span data-ro="time" className="text-enclosure-fg t-fig">
            0:00
          </span>
          {timing && (
            <>
              {" "}
              of <span className="t-fig">{formatTime(timing.total)}</span>, shown{" "}
              {Math.round(timing.speed)}× faster
            </>
          )}
        </p>
        <div className="mt-3 flex gap-2">
          {done ? (
            <button type="button" onClick={again} className="dro-btn">
              Run the program again
            </button>
          ) : (
            <button type="button" onClick={toggle} className="dro-btn" aria-pressed={!playing}>
              {playing ? "Pause the machine" : "Resume the machine"}
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}
