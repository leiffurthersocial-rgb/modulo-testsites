import type { Metadata } from "next";
import { buttonClass } from "../components/button";
import { content } from "../content/site";
import { ColourSwatches } from "../motion/colour-swatches";
import { GlassFloorStage, GlassPicker } from "../motion/glass-hero";
import { SampleForm } from "../motion/sample-form";
import { AnnealingCurve } from "../sections/annealing-curve";

export const metadata: Metadata = {
  title: { absolute: "Ostrel Glass Foundry: cast glass floor tiles and pavement lights" },
  description: content.hero.lead,
};

function SectionHead({ id, title, intro }: { id: string; title: string; intro: string }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
      <h2 id={id} className="t-display t-h2">
        {title}
      </h2>
      <p className="text-muted max-w-[56ch] text-[1.06rem] lg:pt-3">{intro}</p>
    </div>
  );
}

export default function HomePage() {
  const { hero, tiles, colours, made, samples, faq } = content;
  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="relative isolate flex min-h-[max(42rem,100svh)] flex-col justify-end overflow-hidden pt-[46svh] pb-12 sm:pb-16 lg:pt-32"
      >
        <GlassFloorStage />
        {/* Copy sits on a dark scrim over the floor so it stays AA whatever colour is lit. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-[5] bg-[linear-gradient(180deg,var(--site-bg)_0%,transparent_14%,transparent_24%,color-mix(in_srgb,var(--site-bg)_94%,transparent)_42%,var(--site-bg)_100%)] lg:bg-[linear-gradient(90deg,color-mix(in_srgb,var(--site-bg)_92%,transparent)_0%,color-mix(in_srgb,var(--site-bg)_60%,transparent)_38%,transparent_62%),linear-gradient(180deg,var(--site-bg)_0%,transparent_20%,transparent_80%,var(--site-bg)_100%)]"
        />
        <div className="wrap pointer-events-none">
          <div className="pointer-events-auto max-w-[44rem]">
            <h1 id="hero-title" className="t-display t-h1">
              {hero.title}
            </h1>
            <p className="text-fg/85 mt-6 max-w-[34rem] text-[1.12rem]">{hero.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#samples" className={buttonClass("solid")}>
                {content.action}
              </a>
              <a href="#tiles" className={buttonClass("ghost")}>
                {hero.secondary}
              </a>
            </div>
          </div>
          <div className="border-fg/15 pointer-events-auto mt-12 grid gap-8 border-t pt-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <dl className="grid grid-cols-1 gap-x-10 gap-y-3 sm:grid-cols-3">
              {hero.facts.map((f) => (
                <div key={f.term}>
                  <dt className="text-muted text-[13px]">{f.term}</dt>
                  <dd className="t-fig mt-0.5 text-[1.02rem]">{f.value}</dd>
                </div>
              ))}
            </dl>
            <GlassPicker />
          </div>
          <p className="text-muted mt-5 text-[13px] max-lg:hidden">{hero.hint}</p>
        </div>
      </section>

      <section aria-labelledby="tiles" className="wrap scroll-mt-8 py-24 sm:py-32">
        <SectionHead id="tiles" title={tiles.title} intro={tiles.intro} />
        <ul className="mt-12 md:hidden">
          {tiles.rows.map(([name, ...cells]) => (
            <li key={name} className="border-line border-t py-6 last:border-b">
              <h3 className="t-display text-[1.5rem]">{name}</h3>
              <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-3 text-[15px]">
                {cells.map((v, i) => (
                  <div key={i}>
                    <dt className="text-muted text-[13px]">{tiles.columns[i + 1]}</dt>
                    <dd className="t-fig">{v}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
        <div className="relative mt-14 overflow-x-auto max-md:hidden">
          <table className="w-full min-w-[44rem] border-collapse text-left text-[15px]">
            <thead>
              <tr className="text-muted border-line border-b text-[13px]">
                {tiles.columns.map((c) => (
                  <th key={c} scope="col" className="py-3 pr-6 font-normal">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tiles.rows.map(([name, ...cells]) => (
                <tr key={name} className="border-line border-b">
                  <th scope="row" className="t-display py-5 pr-6 text-[1.35rem] font-medium">
                    {name}
                  </th>
                  {cells.map((v, i) => (
                    <td key={i} className="t-fig py-5 pr-6">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-muted mt-5 max-w-[60ch] text-[14px]">{tiles.note}</p>
      </section>

      <section
        aria-labelledby="colours"
        className="border-line scroll-mt-8 border-t py-24 sm:py-32"
      >
        <div className="wrap">
          <SectionHead id="colours" title={colours.title} intro={colours.intro} />
          <div className="mt-14">
            <ColourSwatches />
          </div>
        </div>
      </section>

      <section aria-labelledby="made" className="bg-surface scroll-mt-8 py-24 sm:py-32">
        <div className="wrap">
          <SectionHead id="made" title={made.title} intro={made.intro} />
          <div className="mt-14">
            <AnnealingCurve />
          </div>
        </div>
      </section>

      <section aria-labelledby="samples" className="wrap scroll-mt-8 py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          <div>
            <h2 id="samples" className="t-display t-h2">
              {samples.title}
            </h2>
            <p className="text-muted mt-5 max-w-[44ch] text-[1.06rem]">{samples.intro}</p>
          </div>
          <SampleForm />
        </div>
      </section>

      <section aria-labelledby="faq" className="border-line border-t py-24 sm:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          <h2 id="faq" className="t-display t-h2">
            {faq.title}
          </h2>
          <div>
            {faq.items.map((item) => (
              <details key={item.q} className="group border-line border-b py-5 first:border-t">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[1.1rem] font-semibold [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span
                    aria-hidden
                    className="border-fg/40 group-open:bg-accent group-open:border-accent mt-2 size-2.5 shrink-0 rotate-45 border transition-colors"
                  />
                </summary>
                <p className="text-muted mt-3 max-w-[60ch]">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
