import type { Metadata } from "next";
import { Aurora } from "../components/aurora";
import { ButtonLink } from "../components/button";
import { content } from "../content/site";
import { href } from "../lib/routes";
import { EnergyPanel } from "../sections/energy-panel";
import { DayExplorer } from "../motion/day-explorer";
import { HeroLight } from "../motion/hero-light";

export const metadata: Metadata = {
  title: { absolute: "Kilnlight: solar batteries for family homes" },
  description: content.home.body,
};

const h2 =
  "text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance";

export default function HomePage() {
  const c = content.home;
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <Aurora />
        <HeroLight />
        {/* fade the aurora into the page */}
        <div
          aria-hidden
          className="to-bg pointer-events-none absolute inset-x-0 bottom-0 -z-0 h-1/3 bg-linear-to-b from-transparent"
        />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-5 pt-36 pb-20 text-center sm:pt-44 sm:pb-28">
          <h1 className="max-w-[16ch] text-[clamp(2.6rem,7.2vw,5.4rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-balance">
            {c.title}
          </h1>
          <p className="text-fg/85 mt-6 max-w-[36rem] text-[17px] leading-relaxed sm:text-[19px]">
            {c.body}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
            {c.ctas.map((cta) => (
              <ButtonLink key={cta.label} href={href(cta.path)} variant={cta.variant}>
                {cta.label}
              </ButtonLink>
            ))}
          </div>
          <dl className="mt-9 flex flex-wrap justify-center gap-x-8 gap-y-2 text-[15px] tabular-nums">
            {c.facts.map((f) => (
              <div key={f.k} className="flex gap-1.5">
                <dt className="text-fg/75">{f.k}</dt>
                <dd className="font-semibold">{f.v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-14 w-full">
            <EnergyPanel />
          </div>
        </div>
      </section>

      <section id="day" className="border-line scroll-mt-24 border-y">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
          <div className="max-w-2xl">
            <h2 className={h2}>{c.day.title}</h2>
            <p className="text-muted mt-5 text-[17px] leading-relaxed">{c.day.intro}</p>
          </div>
          <div className="mt-14">
            <DayExplorer />
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:py-32">
        <div className="grid gap-10 lg:grid-cols-[22rem_1fr] lg:gap-16">
          <div>
            <h2 className={h2}>{c.features.title}</h2>
            <p className="text-muted mt-5 text-[17px] leading-relaxed">{c.features.intro}</p>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {c.features.items.map((f) => (
              <li key={f.title} className="border-line border-t py-6">
                <h3 className="text-[18px] font-semibold tracking-tight">{f.title}</h3>
                <p className="text-muted mt-2 text-[15px] leading-relaxed">{f.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="how" className="border-line scroll-mt-24 border-t">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:py-32">
          <h2 className={h2}>{c.how.title}</h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {c.how.steps.map((s, i) => (
              <li key={s.title} className="border-fg/40 border-t pt-6">
                <span className="text-accent text-[28px] leading-none font-semibold tabular-nums">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-[20px] font-semibold tracking-tight">{s.title}</h3>
                <p className="text-muted mt-2 text-[15px] leading-relaxed">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-line relative isolate overflow-hidden border-t">
        <Aurora className="opacity-60" />
        <div className="relative mx-auto max-w-3xl px-5 py-28 text-center sm:py-36">
          <h2 className="text-[clamp(2.2rem,5vw,3.75rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance">
            {c.final.title}
          </h2>
          <p className="text-muted mx-auto mt-5 max-w-xl text-[17px]">{c.final.body}</p>
          <div className="mt-9">
            <ButtonLink href={href(c.final.cta.path)}>{c.final.cta.label}</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
