"use client";

import { glassColours } from "../content/site";
import { setChoice, useChoice } from "../lib/glass-choice";

/**
 * The five colours as cast samples: a thick square of glass with light coming up through it
 * (CSS only: layered gradients for the body, the bright bevel and a few seed bubbles).
 * Choosing one recasts the hero floor and preselects the sample form.
 */
export function ColourSwatches() {
  const { colour } = useChoice();
  return (
    <ul className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
      {glassColours.map((c) => {
        const on = c.id === colour;
        return (
          <li key={c.id}>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => setChoice({ colour: c.id })}
              className="group block w-full text-left"
            >
              <span
                aria-hidden
                className={`relative block aspect-square overflow-hidden rounded-[6px] transition-[transform,box-shadow] duration-300 group-hover:-translate-y-1 ${on ? "outline-fg outline-2 outline-offset-4" : ""}`}
                style={{
                  background: [
                    // bubbles
                    `radial-gradient(circle at 22% 68%, ${c.glow} 0 1.5px, transparent 2.5px)`,
                    `radial-gradient(circle at 71% 31%, ${c.glow} 0 1px, transparent 2px)`,
                    `radial-gradient(circle at 58% 77%, ${c.glow} 0 1.2px, transparent 2.2px)`,
                    // light from below, brightest at the bevel
                    `radial-gradient(120% 120% at 50% 110%, ${c.glow}cc, transparent 55%)`,
                    `linear-gradient(180deg, ${c.glass}, color-mix(in srgb, ${c.glass} 55%, #050607))`,
                  ].join(","),
                  boxShadow: `inset 0 0 0 1px ${c.glow}55, inset 0 0 22px 4px ${c.glow}66, 0 30px 60px -30px ${c.glass}`,
                }}
              />
              <span className="mt-4 flex items-baseline justify-between gap-3">
                <span className="text-[1.05rem] font-semibold">{c.name}</span>
                {on && (
                  <span className="text-accent text-[13px] max-sm:hidden">On the floor above</span>
                )}
              </span>
              <span className="text-muted mt-1 block text-[15px]">{c.note}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
