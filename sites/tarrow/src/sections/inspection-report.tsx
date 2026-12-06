import { content } from "../content/site";

const mm = (v: number, d = 3) => v.toFixed(d);
const signed = (v: number) => `${v > 0 ? "+" : v < 0 ? "−" : "±"}${Math.abs(v).toFixed(3)}`;

/**
 * A first-article inspection report, laid out like the sheet that ships with the parts. Each row
 * draws its tolerance band and where the part measured inside it: the shop's real product is the
 * certainty, so the page shows it rather than claims it.
 */
export function InspectionReport() {
  const r = content.report;
  return (
    <figure className="bg-surface border-line rounded-card border">
      <div className="border-line flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b px-5 py-4">
        <figcaption className="font-semibold">Inspection report, LC-40 lens cell</figcaption>
        <span className="text-muted t-fig text-sm">Batch 26-0412, part 1 of 25</span>
      </div>
      <div className="relative overflow-x-auto">
        <table className="w-full min-w-[44rem] border-collapse text-left text-[15px]">
          <thead>
            <tr className="text-muted border-line border-b text-sm">
              {r.columns.map((c, i) => (
                <th
                  key={c}
                  scope="col"
                  className={`px-5 py-3 font-medium ${i > 0 ? "text-right" : ""}`}
                >
                  {c}
                </th>
              ))}
              <th scope="col" className="w-[13rem] px-5 py-3">
                <span className="sr-only">Position in tolerance band</span>
              </th>
            </tr>
          </thead>
          <tbody className="t-fig">
            {r.rows.map((row) => {
              const dev = row.measured - row.nominal;
              const pos = ((dev - row.lo) / (row.hi - row.lo)) * 100;
              const zero = ((0 - row.lo) / (row.hi - row.lo)) * 100;
              return (
                <tr key={row.feature} className="border-line border-b last:border-b-0">
                  <th scope="row" className="px-5 py-3.5 font-semibold">
                    {row.feature}
                  </th>
                  <td className="px-5 py-3.5 text-right">{mm(row.nominal)}</td>
                  <td className="text-muted px-5 py-3.5 text-right whitespace-nowrap">
                    {row.lo === -row.hi
                      ? `±${mm(row.hi)}`
                      : `${signed(row.hi)} / ${signed(row.lo)}`}
                  </td>
                  <td className="px-5 py-3.5 text-right font-semibold">{mm(row.measured)}</td>
                  <td className="px-5 py-3.5 text-right">{signed(dev)}</td>
                  <td className="px-5 py-3.5" aria-hidden>
                    <div className="relative h-5">
                      <div className="bg-accent/10 border-accent/40 absolute inset-y-1 right-0 left-0 rounded-[2px] border" />
                      <div
                        className="bg-fg/30 absolute inset-y-0 w-px"
                        style={{ left: `${zero}%` }}
                      />
                      <div
                        className="bg-accent absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45"
                        style={{ left: `${pos}%` }}
                      />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="border-line text-muted border-t px-5 py-3 text-sm">{r.signed}</p>
    </figure>
  );
}
