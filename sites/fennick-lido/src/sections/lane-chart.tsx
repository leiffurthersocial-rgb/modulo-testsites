import { content, type Kind } from "../content/site";

const fill: Record<Kind, string> = {
  slow: "bg-water text-fg",
  medium: "bg-water text-fg",
  fast: "bg-water text-fg",
  lessons: "bg-sun text-fg",
  club: "bg-fg text-bg",
  aquafit: "bg-accent text-accent-fg",
};

const clock = (h: number) => `${String(Math.floor(h)).padStart(2, "0")}:${h % 1 ? "30" : "00"}`;

/**
 * The lane timetable drawn like the pool from above: one band per pair of lanes, time running
 * along the length. A real table follows for screen readers.
 */
export function LaneChart() {
  const l = content.lanes;
  const span = l.end - l.start;
  const pct = (h: number) => `${((h - l.start) / span) * 100}%`;
  const hours = [8, 10, 12, 14, 16, 18, 20];

  return (
    <div>
      <div aria-hidden className="overflow-x-auto">
        <div className="min-w-[48rem]">
          <div className="text-muted relative mr-[calc(0.5rem+2px)] ml-[calc(7rem+2px)] h-6 text-[13px] tabular-nums">
            {hours.map((h) => (
              <span key={h} className="absolute -translate-x-1/2" style={{ left: pct(h) }}>
                {clock(h)}
              </span>
            ))}
          </div>
          <div className="border-fg/80 bg-surface space-y-2 rounded-[14px] border-2 p-2">
            {l.rows.map((row) => (
              <div key={row.lanes} className="flex items-center gap-2">
                <span className="w-[6rem] shrink-0 text-[14px] font-bold">{row.lanes}</span>
                <div className="relative h-12 flex-1">
                  {row.blocks.map((b) => (
                    <span
                      key={`${b.kind}-${b.from}`}
                      className={`border-surface absolute inset-y-0 flex items-center overflow-hidden rounded-[8px] border-2 px-2.5 text-[13px] font-bold whitespace-nowrap ${fill[b.kind]}`}
                      style={{ left: pct(b.from), width: `calc(${pct(b.to)} - ${pct(b.from)})` }}
                    >
                      {l.kinds[b.kind]}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="sr-only">
        <table>
          <caption>{l.title}</caption>
          <thead>
            <tr>
              <th scope="col">Lanes</th>
              <th scope="col">Times</th>
            </tr>
          </thead>
          <tbody>
            {l.rows.map((row) => (
              <tr key={row.lanes}>
                <th scope="row">{row.lanes}</th>
                <td>
                  {row.blocks
                    .map((b) => `${l.kinds[b.kind]} ${clock(b.from)} to ${clock(b.to)}`)
                    .join("; ")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
