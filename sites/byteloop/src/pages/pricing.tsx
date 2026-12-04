import type { Metadata } from "next";
import { cx } from "@modulo/core";
import { content } from "../content/site";

export const metadata: Metadata = { title: "Pricing" };

export default function PricingPage() {
  const c = content.pricing;
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
      <h1 className="font-display text-[clamp(2.4rem,5vw,4rem)] leading-none font-bold tracking-[-0.03em]">
        {c.title}
      </h1>
      <p className="text-muted mt-4 text-[14px]">{c.intro}</p>
      <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
        {c.plans.map((p) => (
          <li
            key={p.name}
            className={cx(
              "rounded-card border-line flex flex-col border p-6",
              p.highlight
                ? "bg-accent text-accent-fg shadow-[6px_6px_0_0_var(--site-fg)]"
                : "bg-surface",
            )}
          >
            <h2 className="text-[13px]">{p.name}</h2>
            <p className="font-display mt-4 text-5xl font-bold tracking-tight">
              {p.price}
              <span className="text-base font-normal">{p.unit}</span>
            </p>
            <p className={cx("mt-1 text-[12px]", p.highlight ? "text-accent-fg/80" : "text-muted")}>
              {p.events}
            </p>
            <ul className="mt-6 space-y-2 text-[13px]">
              {p.features.map((f) => (
                <li key={f}>+ {f}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="text-muted mt-10 text-[12px]">{c.note}</p>
    </section>
  );
}
