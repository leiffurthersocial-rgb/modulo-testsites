"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import still from "../../assets/hero-still.jpg";
import { content, glassColours } from "../content/site";
import { setChoice, useChoice } from "../lib/glass-choice";
import type { GlassFloor } from "./glass-floor/renderer";

const BG = "#0b0e0f";

/**
 * The hero floor: cast glass tiles lit from below (original WebGL, ./glass-floor/renderer.ts).
 * A still frame of the same shader is the server render; the canvas fades in over it. The
 * colour and finish pickers are real radio groups, so the floor can be recast from the keyboard.
 */
export function GlassFloorStage() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const floor = useRef<GlassFloor | null>(null);
  const [live, setLive] = useState(false);
  const { colour, finish } = useChoice();
  const current = glassColours.find((c) => c.id === colour)!;
  const initial = useRef({ colour: current, frost: finish === "sandblasted" ? 1 : 0 });

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let disposed = false;
    let io: IntersectionObserver | null = null;
    let seen = false;
    const sync = () => {
      const f = floor.current;
      if (!f) return;
      if (seen && !document.hidden) f.start();
      else f.stop();
    };
    document.addEventListener("visibilitychange", sync);

    import("./glass-floor/renderer")
      .then(({ createGlassFloor }) => {
        if (disposed) return;
        const f = createGlassFloor(el, {
          colour: initial.current.colour,
          frost: initial.current.frost,
          background: BG,
          reduced,
        });
        floor.current = f;
        io = new IntersectionObserver(
          ([e]) => {
            seen = !!e?.isIntersecting;
            sync();
          },
          { threshold: 0.02 },
        );
        io.observe(el);
        requestAnimationFrame(() => setLive(true));
      })
      .catch(() => {
        /* No WebGL: the still stays. */
      });

    return () => {
      disposed = true;
      io?.disconnect();
      document.removeEventListener("visibilitychange", sync);
      floor.current?.dispose();
      floor.current = null;
    };
  }, []);

  useEffect(() => {
    floor.current?.setColour(current);
  }, [current]);
  useEffect(() => {
    floor.current?.setFrost(finish === "sandblasted" ? 1 : 0);
  }, [finish]);

  const local = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top] as const;
  };

  return (
    <div
      className="absolute inset-0 -z-10"
      onPointerMove={(e) => floor.current?.pointer(...local(e))}
      onPointerLeave={() => floor.current?.pointer(null)}
      onPointerDown={(e) => floor.current?.ripple(...local(e))}
    >
      <Image
        src={still}
        alt=""
        fill
        priority
        sizes="100vw"
        className={`object-cover transition-opacity duration-1000 ${live ? "opacity-0" : "opacity-100"}`}
      />
      <canvas
        ref={canvas}
        role="img"
        aria-label={content.hero.canvasLabel}
        className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${live ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}

/** Colour and finish, as radio groups. Shared with the rest of the page through glass-choice. */
export function GlassPicker() {
  const { colour, finish } = useChoice();
  const h = content.hero;
  return (
    <div className="flex flex-wrap items-end gap-x-8 gap-y-4">
      <fieldset>
        <legend className="text-muted mb-2 text-[13px]">
          {h.pickerLabel}:{" "}
          <span className="text-fg">{glassColours.find((c) => c.id === colour)!.name}</span>
        </legend>
        <div className="flex gap-3">
          {glassColours.map((c) => (
            <label
              key={c.id}
              className="group relative grid size-9 cursor-pointer place-items-center"
            >
              <input
                type="radio"
                name="hero-glass"
                value={c.id}
                checked={colour === c.id}
                onChange={() => setChoice({ colour: c.id })}
                className="peer sr-only"
              />
              <span
                aria-hidden
                className="peer-checked:ring-fg peer-focus-visible:outline-accent ring-fg/25 size-6 rotate-45 rounded-[3px] ring-1 ring-offset-2 ring-offset-transparent transition-[box-shadow,transform] duration-200 group-hover:scale-110 peer-checked:ring-2 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4"
                style={{
                  background: `linear-gradient(135deg, ${c.glow}, ${c.glass} 55%, ${c.glass})`,
                  boxShadow: `0 0 18px -2px ${c.glass}`,
                }}
              />
              <span className="sr-only">{c.name}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="text-muted mb-2 text-[13px]">{h.finishLabel}</legend>
        <div className="border-line flex rounded-[4px] border p-0.5 text-[14px]">
          {h.finishes.map((f) => (
            <label key={f.id} className="cursor-pointer">
              <input
                type="radio"
                name="hero-finish"
                value={f.id}
                checked={finish === f.id}
                onChange={() => setChoice({ finish: f.id })}
                className="peer sr-only"
              />
              <span className="text-muted peer-checked:bg-fg/12 peer-checked:text-fg peer-focus-visible:outline-accent block rounded-[3px] px-3 py-1.5 transition-colors peer-focus-visible:outline-2">
                {f.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
