import { pageMetadata } from "@modulo/core/seo";
import { ButtonLink } from "../components/button";
import { QuoteForm } from "../components/quote-form";
import { content } from "../content/site";
import { archivoFamily } from "../fonts";
import { href } from "../lib/routes";
import { LensCellDrawing } from "../motion/lens-cell-drawing";
import { MachiningHero } from "../motion/machining-hero";
import { InspectionReport } from "../sections/inspection-report";
import { PriceEstimator } from "../motion/price-estimator";
import { ToleranceFigure } from "../motion/tolerance-figure";

export const metadata = pageMetadata(
  "CNC parts for scientific instrument makers",
  "Tarrow Machine Works machines 1 to 200 parts in aluminium, stainless steel, titanium and PEEK, with a measured inspection report for every batch.",
);

const section = "scroll-mt-6 border-line border-t";
const inner = "wrap py-[clamp(3.5rem,8vw,6.5rem)]";

function Table({
  columns,
  rows,
}: {
  columns: readonly string[];
  rows: readonly (readonly string[])[];
}) {
  return (
    <div className="bg-surface border-line rounded-card overflow-x-auto border">
      <table className="w-full min-w-[34rem] border-collapse text-left text-[15px]">
        <thead>
          <tr className="text-muted border-line border-b">
            {columns.map((c, i) => (
              <th
                key={c}
                scope="col"
                className={`px-4 py-3 font-medium ${i >= 2 ? "text-right" : ""}`}
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-line border-b last:border-b-0">
              {r.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="px-4 py-3.5 font-semibold">
                    {cell}
                  </th>
                ) : (
                  <td
                    key={i}
                    className={`px-4 py-3.5 ${i >= 2 ? "t-fig text-right whitespace-nowrap" : "text-muted"}`}
                  >
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Home() {
  const { hero, tolerance, parts, drawing, report, estimator, process, machines, prices, quote } =
    content;
  const home = href("/");

  return (
    <>
      {/* Hero: the machine enclosure. The part is cut live from its program behind the copy. */}
      <section className="bg-enclosure text-enclosure-fg on-dark relative isolate overflow-hidden bg-[radial-gradient(ellipse_70%_80%_at_72%_45%,#262d32,transparent_70%)]">
        <div className="wrap flex flex-col gap-8 pt-[clamp(2.5rem,7vw,5.5rem)] pb-8 lg:min-h-[max(44rem,min(calc(100svh-4rem),58rem))] lg:pb-[clamp(2rem,5vw,4rem)]">
          <div className="relative z-10 max-w-[33rem]">
            <h1 className="t-h1">{hero.title}</h1>
            <p className="t-lead text-enclosure-muted mt-6">{hero.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={`${home}#quote`} variant="light">
                {content.action}
              </ButtonLink>
              <ButtonLink href={`${home}#prices`} variant="light-outline">
                {hero.secondary}
              </ButtonLink>
            </div>
            <dl className="border-enclosure-line mt-10 grid grid-cols-3 gap-4 border-t pt-5 text-[14px] max-sm:grid-cols-1 max-sm:gap-2">
              {hero.facts.map((f) => (
                <div key={f.term}>
                  <dt className="text-enclosure-muted">{f.term}</dt>
                  <dd className="t-fig mt-0.5 text-[15px] font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <MachiningHero />
        </div>
        {/* Keeps the copy readable where the machine runs behind it. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-0 w-[62%] bg-[linear-gradient(90deg,var(--site-enclosure)_30%,transparent)] max-lg:hidden"
        />
      </section>

      {/* The one bold move: the tolerance as a dimensioned figure. */}
      <section aria-label="Standard tolerance" className="border-line border-t">
        <ToleranceFigure figure={tolerance.figure} fontFamily={archivoFamily} />
        <div className="wrap flex flex-col gap-2 pb-10 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="max-w-[36rem] text-[1.05rem] font-medium">{tolerance.text}</p>
          <p className="text-muted text-sm max-sm:hidden">{tolerance.hint}</p>
        </div>
      </section>

      <section id="parts" className={section}>
        <div className={inner}>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
            <div>
              <h2 className="t-h2">{parts.title}</h2>
              <p className="text-muted mt-4">{parts.intro}</p>
            </div>
            <div>
              <Table columns={parts.columns} rows={parts.rows} />
              <p className="text-muted mt-3 text-sm">{parts.note}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="drawing" className={section}>
        <div className={inner}>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
            <div>
              <h2 className="t-h2">{drawing.title}</h2>
              <p className="text-muted mt-4">{drawing.intro}</p>
              <ul className="mt-6 space-y-3 text-[15px]">
                {drawing.points.map((p) => (
                  <li key={p} className="border-fg/80 border-l-2 pl-3">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <LensCellDrawing />
          </div>
        </div>
      </section>

      <section id="report" className={section}>
        <div className={inner}>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
            <div>
              <h2 className="t-h2">{report.title}</h2>
              <p className="text-muted mt-4">{report.intro}</p>
            </div>
            <div>
              <InspectionReport />
              <p className="text-muted mt-3 text-sm">{report.note}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className={section}>
        <div className={inner}>
          <h2 className="t-h2">{process.title}</h2>
          <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {process.steps.map((s, i) => (
              <li key={s.title} className="border-fg/80 border-t-2 pt-4">
                <span className="t-fig text-accent text-[2rem] leading-none font-[650] [font-stretch:80%]">
                  {i + 1}
                </span>
                <h3 className="t-h3 mt-3">{s.title}</h3>
                <p className="text-muted mt-2 text-[15px]">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="machines" className={section}>
        <div className={inner}>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
            <div>
              <h2 className="t-h2">{machines.title}</h2>
              <p className="text-muted mt-4">{machines.intro}</p>
            </div>
            <dl className="divide-line border-line divide-y border-y">
              {machines.items.map((m) => (
                <div key={m.name} className="grid gap-1 py-4 sm:grid-cols-2 sm:gap-6">
                  <dt className="font-semibold">{m.name}</dt>
                  <dd className="t-fig text-muted">{m.spec}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="prices" className={section}>
        <div className={inner}>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
            <div>
              <h2 className="t-h2">{prices.title}</h2>
              <p className="text-muted mt-4">{prices.intro}</p>
            </div>
            <div>
              <Table columns={prices.columns} rows={prices.rows} />
              <p className="mt-3 text-sm">{prices.setup}</p>
              <h3 className="t-h3 mt-12">{estimator.title}</h3>
              <p className="text-muted mt-2 mb-5">{estimator.intro}</p>
              <PriceEstimator />
            </div>
          </div>
        </div>
      </section>

      <section id="quote" className={section}>
        <div className={inner}>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
            <div>
              <h2 className="t-h2">{quote.title}</h2>
              <p className="text-muted mt-4">{quote.intro}</p>
            </div>
            <div className="bg-surface border-line rounded-card border p-[clamp(1.25rem,3vw,2rem)]">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
