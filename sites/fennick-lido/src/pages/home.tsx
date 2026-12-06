import Link from "next/link";
import { pageMetadata } from "@modulo/core/seo";
import { content } from "../content/site";
import { href } from "../lib/routes";
import { BuyForm } from "../motion/buy-form";
import { OpenNow } from "../motion/open-now";
import { PoolSurface } from "../motion/pool-surface";
import { LaneChart } from "../sections/lane-chart";

export const metadata = pageMetadata("Heated outdoor pool in Fennick Park", content.hero.lead);

const section = "scroll-mt-4";
const inner = "wrap py-[clamp(4rem,9vw,7rem)]";
const h2 = "t-display text-[clamp(2.4rem,5vw,4rem)]";

export default function Home() {
  const { hero, lanes, prices, visit } = content;
  const home = href("/");

  return (
    <>
      <section className="pt-[clamp(6rem,12vw,8rem)]">
        <div className="wrap grid gap-8 pb-[clamp(2rem,5vw,3.5rem)] lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16">
          <div>
            <OpenNow />
            <h1 className="t-display mt-5 text-[clamp(2.9rem,7vw,6rem)]">{hero.title}</h1>
          </div>
          <div>
            <p className="text-[clamp(1.05rem,1rem+0.3vw,1.25rem)] leading-relaxed">{hero.lead}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={`${home}#prices`}
                className="bg-accent text-accent-fg hover:bg-fg inline-flex min-h-12 items-center rounded-full px-6 font-bold transition-colors"
              >
                {content.action}
              </Link>
              <Link
                href={`${home}#lanes`}
                className="border-fg hover:bg-fg hover:text-bg inline-flex min-h-12 items-center rounded-full border-2 px-6 font-bold transition-colors"
              >
                {hero.secondary}
              </Link>
            </div>
          </div>
        </div>

        {/* The one bold move: the water itself. */}
        <div className="px-[clamp(0.5rem,1.5vw,1.25rem)]">
          <div className="relative h-[clamp(20rem,58vh,40rem)] overflow-hidden rounded-[clamp(14px,2vw,28px)]">
            <PoolSurface />
            <p className="bg-bg/90 text-muted absolute right-4 bottom-4 rounded-full px-3 py-1 text-[13px] max-md:hidden">
              {hero.hint}
            </p>
          </div>
        </div>

        <dl className="wrap grid grid-cols-1 gap-6 py-10 sm:grid-cols-3">
          {hero.facts.map((f) => (
            <div key={f.k} className="border-fg border-t-2 pt-3">
              <dt className="text-muted text-[15px]">{f.k}</dt>
              <dd className="t-display mt-1 text-[clamp(1.8rem,3vw,2.4rem)] tabular-nums">{f.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="lanes" className={`${section} bg-water`}>
        <div className={inner}>
          <h2 className={h2}>{lanes.title}</h2>
          <p className="mt-4 max-w-[40rem]">{lanes.intro}</p>
          <div className="mt-10">
            <LaneChart />
          </div>
        </div>
      </section>

      <section id="prices" className={section}>
        <div className={inner}>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <div>
              <h2 className={h2}>{prices.title}</h2>
              <p className="text-muted mt-4 max-w-[30rem]">{prices.intro}</p>
            </div>
            <div>
              <dl className="divide-line border-fg divide-y border-y-2">
                {prices.rows.map((p) => (
                  <div key={p.name} className="flex items-baseline justify-between gap-6 py-4">
                    <dt className="text-[18px] font-semibold">
                      {p.name}
                      {"note" in p && (
                        <span className="text-muted block text-[14px] font-normal">{p.note}</span>
                      )}
                    </dt>
                    <dd className="t-display text-[1.9rem] tabular-nums">{p.price}</dd>
                  </div>
                ))}
              </dl>
              <BuyForm />
            </div>
          </div>
        </div>
      </section>

      <section id="visit" className={`${section} border-line border-t`}>
        <div className={inner}>
          <h2 className={h2}>{visit.title}</h2>
          <dl className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {visit.items.map((v) => (
              <div key={v.k}>
                <dt className="text-accent text-[15px] font-bold">{v.k}</dt>
                <dd className="mt-1 text-[18px] leading-relaxed">{v.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
