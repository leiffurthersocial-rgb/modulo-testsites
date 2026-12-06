import Link from "next/link";
import { pageMetadata } from "@modulo/core/seo";
import { content } from "../content/site";
import { href } from "../lib/routes";
import { Booking } from "../motion/booking";
import { DepartureBoard } from "../motion/departure-board";

export const metadata = pageMetadata("Sleeper trains from Hamburg", content.hero.lead);

const section = "border-line scroll-mt-4 border-t";
const inner = "wrap py-[clamp(4rem,9vw,7rem)]";
const h2 = "t-display text-[clamp(2.6rem,5.5vw,4.5rem)]";

export default function Home() {
  const { hero, cabins, routes, book, onBoard } = content;
  const home = href("/");

  return (
    <>
      <section
        id="tonight"
        className="wrap scroll-mt-4 pt-[clamp(3rem,7vw,5.5rem)] pb-[clamp(3rem,7vw,6rem)]"
      >
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <h1 className="t-display text-[clamp(3.4rem,9vw,7.5rem)]">{hero.title}</h1>
          <div>
            <p className="text-[clamp(1.05rem,1rem+0.3vw,1.25rem)] leading-relaxed">{hero.lead}</p>
            <p className="text-accent mt-4 font-semibold">{hero.fact}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={`${home}#book`}
                className="bg-accent text-accent-fg rounded-card inline-flex min-h-12 items-center px-6 font-bold transition-[filter] hover:brightness-110"
              >
                {content.action}
              </Link>
              <Link
                href={`${home}#routes`}
                className="border-fg/40 hover:border-fg rounded-card inline-flex min-h-12 items-center border px-6 font-semibold transition-colors"
              >
                {hero.secondary}
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-[clamp(2.5rem,6vw,4.5rem)]">
          <DepartureBoard />
        </div>
      </section>

      <section id="cabins" className={section}>
        <div className={inner}>
          <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <h2 className={h2}>{cabins.title}</h2>
            <p className="text-muted max-w-[38rem] self-end">{cabins.intro}</p>
          </div>
          <ul className="border-line bg-line mt-12 grid gap-px overflow-hidden rounded-[10px] border md:grid-cols-3">
            {cabins.items.map((c) => (
              <li key={c.name} className="bg-bg flex flex-col p-[clamp(1.25rem,2.5vw,2rem)]">
                <h3 className="t-display text-[2rem]">{c.name}</h3>
                <p className="text-muted text-[15px]">{c.berths}</p>
                <p className="mt-6 text-[15px] leading-relaxed">{c.detail}</p>
                <p className="mt-auto pt-8">
                  <span className="text-muted text-[14px]">from </span>
                  <span className="t-display text-accent text-[2.75rem]">{c.price}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="routes" className={section}>
        <div className={inner}>
          <h2 className={h2}>{routes.title}</h2>
          <p className="text-muted mt-4 max-w-[38rem]">{routes.intro}</p>
          <ol className="mt-12 space-y-10">
            {routes.list.map((r) => (
              <li
                key={r.to}
                className="grid gap-4 md:grid-cols-[14rem_minmax(0,1fr)] md:items-center md:gap-10"
              >
                <div>
                  <h3 className="t-display text-[2.25rem]">{r.to}</h3>
                  <p className="text-muted text-[15px] tabular-nums">
                    {r.depart} → {r.arrive}
                  </p>
                </div>
                <div className="relative">
                  <div aria-hidden className="bg-fg/30 absolute top-[7px] right-0 left-0 h-0.5" />
                  <ol
                    className="relative flex justify-between"
                    aria-label={`Stops on the ${r.to} train`}
                  >
                    {r.stops.map((s, i) => (
                      <li
                        key={s}
                        className={`flex flex-col ${i === 0 ? "items-start" : i === r.stops.length - 1 ? "items-end" : "items-center"}`}
                      >
                        <span
                          aria-hidden
                          className={`block size-4 rounded-full border-2 ${i === 0 || i === r.stops.length - 1 ? "bg-accent border-accent" : "bg-bg border-fg/70"}`}
                        />
                        <span className="mt-2 text-[14px] max-sm:text-[12px]">{s}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="book" className={section}>
        <div className={inner}>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <div>
              <h2 className={h2}>{book.title}</h2>
              <p className="text-muted mt-4">{book.intro}</p>
            </div>
            <div className="bg-surface rounded-[10px] p-[clamp(1.25rem,3vw,2.25rem)]">
              <Booking />
            </div>
          </div>
        </div>
      </section>

      <section id="on-board" className={section}>
        <div className={inner}>
          <h2 className={h2}>{onBoard.title}</h2>
          <dl className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {onBoard.items.map((item) => (
              <div key={item.q} className="border-line border-t pt-5">
                <dt className="text-[18px] font-bold">{item.q}</dt>
                <dd className="text-muted mt-2 leading-relaxed">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
