import type { Metadata } from "next";
import { Aurora } from "../components/aurora";
import { ButtonLink } from "../components/button";
import { Icon } from "../components/icon";
import { content } from "../content/site";
import { href } from "../lib/routes";
import { EnergyPanel } from "../sections/energy-panel";
import { RatingBadge } from "../sections/rating-badge";

export const metadata: Metadata = {
  title: { absolute: "Kilnlight — Sunlight by day, power all night" },
};

export default function HomePage() {
  const c = content.home;
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <Aurora />
        {/* fade the aurora into the page */}
        <div
          aria-hidden
          className="to-bg pointer-events-none absolute inset-x-0 bottom-0 -z-0 h-1/3 bg-linear-to-b from-transparent"
        />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-5 pt-36 pb-20 text-center sm:pt-44 sm:pb-28">
          <p className="border-accent/35 bg-accent/10 text-fg/90 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px]">
            <span aria-hidden className="bg-accent size-1.5 rotate-45" />
            {c.badge}
          </p>
          <h1 className="mt-7 text-[clamp(2.6rem,7.2vw,5.4rem)] leading-[1.02] font-semibold tracking-[-0.045em]">
            {c.title.before}
            <br />
            <span className="text-gradient">{c.title.highlight}</span> {c.title.after}
          </h1>
          <p className="text-muted mt-6 max-w-[38rem] text-[16px] leading-relaxed sm:text-[18px]">
            {c.body}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
            {c.ctas.map((cta) => (
              <ButtonLink key={cta.label} href={href(cta.path)}>
                <Icon name={cta.icon} />
                {cta.label}
              </ButtonLink>
            ))}
          </div>
          <p className="text-faint mt-7 font-mono text-[12px] tracking-wide sm:text-[13px]">
            {c.reassurance.join("  ·  ")}
          </p>
          <div className="mt-14 w-full">
            <EnergyPanel />
          </div>
        </div>
      </section>

      <section aria-label="Kilnlight in numbers" className="border-line border-y">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 lg:grid-cols-4">
          {c.stats.map((s) => (
            <div
              key={s.k}
              className="border-line px-6 py-8 odd:border-r lg:border-r lg:last:border-r-0"
            >
              <dt className="sr-only">{s.k}</dt>
              <dd>
                <span className="block text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold tracking-tight">
                  {s.v}
                </span>
                <span className="text-muted mt-1 block text-[13px]">{s.k}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="features" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:py-32">
        <p className="text-accent font-mono text-[12px] tracking-widest uppercase">
          {c.features.eyebrow}
        </p>
        <h2 className="mt-4 max-w-2xl text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.035em]">
          {c.features.title}
        </h2>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.features.items.map((f) => (
            <li
              key={f.title}
              className="group rounded-card border-line bg-surface hover:border-accent/30 border p-6 transition-colors duration-300"
            >
              <span className="border-line bg-surface-2 text-accent group-hover:bg-accent/15 grid size-10 place-items-center rounded-[10px] border transition-colors duration-300">
                <Icon name={f.icon} className="size-5" />
              </span>
              <h3 className="mt-5 text-[17px] font-semibold tracking-tight">{f.title}</h3>
              <p className="text-muted mt-2 text-[14px] leading-relaxed">{f.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="how" className="border-line scroll-mt-24 border-t">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
          <p className="text-accent font-mono text-[12px] tracking-widest uppercase">
            {c.how.eyebrow}
          </p>
          <h2 className="mt-4 max-w-2xl text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.035em]">
            {c.how.title}
          </h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
            {c.how.steps.map((s) => (
              <li key={s.n} className="border-line border-t pt-6">
                <span className="text-faint font-mono text-[13px]">{s.n}</span>
                <h3 className="mt-3 text-[20px] font-semibold tracking-tight">{s.title}</h3>
                <p className="text-muted mt-2 text-[15px] leading-relaxed">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-line border-t">
        <figure className="mx-auto max-w-4xl px-5 py-24 text-center sm:py-32">
          <blockquote className="text-[clamp(1.5rem,3.2vw,2.25rem)] leading-snug font-medium tracking-[-0.02em]">
            “{c.quote.text}”
          </blockquote>
          <figcaption className="mt-8 text-[14px]">
            <span className="font-semibold">{c.quote.by}</span>
            <span className="text-muted"> — {c.quote.where}</span>
          </figcaption>
        </figure>
      </section>

      <section className="border-line relative isolate overflow-hidden border-t">
        <Aurora className="opacity-60" />
        <div className="relative mx-auto max-w-3xl px-5 py-28 text-center sm:py-36">
          <h2 className="text-[clamp(2.2rem,5vw,3.75rem)] leading-[1.02] font-semibold tracking-[-0.04em]">
            {c.final.title}
          </h2>
          <p className="text-muted mt-5 text-[17px]">{c.final.body}</p>
          <div className="mt-9">
            <ButtonLink href={href(c.final.cta.path)}>
              <Icon name="sun" />
              {c.final.cta.label}
            </ButtonLink>
          </div>
        </div>
      </section>

      <RatingBadge />
    </>
  );
}
