import { cx } from "@modulo/core";
import { Icon } from "../components/icon";
import { Logo } from "../components/logo";
import { content } from "../content/site";
import { LiveValue } from "../motion/live-value";

/** The home-energy "command panel": a static illustration of the Kilnlight app. */
export function EnergyPanel() {
  const p = content.home.panel;
  return (
    <figure
      aria-label="Kilnlight app showing live home energy"
      className="glass mx-auto w-full max-w-[600px] overflow-hidden rounded-[18px] text-left shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8)]"
    >
      <div className="border-line flex items-center gap-3 border-b px-4 py-3.5 sm:px-5">
        <Icon name="search" className="text-muted size-[18px]" />
        <span className="text-fg flex-1 text-[15px] sm:text-[16px]">{p.query}</span>
        <span className="border-line bg-surface-2 text-muted inline-flex items-center gap-1.5 rounded-md border px-2 py-1 font-mono text-[11px]">
          <span className="bg-accent size-1.5 animate-pulse rounded-full" />
          {p.chip}
        </span>
      </div>
      <ul className="p-2">
        {p.rows.map((row) => (
          <li
            key={row.label}
            className={cx(
              "flex items-center gap-3 rounded-[10px] px-3 py-2.5",
              "active" in row && row.active && "border-accent/30 bg-accent/10 border",
            )}
          >
            <span
              className={cx(
                "border-line grid size-8 shrink-0 place-items-center rounded-lg border",
                "active" in row && row.active
                  ? "bg-accent/20 text-accent"
                  : "bg-surface-2 text-muted",
              )}
            >
              <Icon name={row.icon} />
            </span>
            <span className="flex-1 text-[14px] sm:text-[15px]">
              {row.label}{" "}
              {"note" in row && (
                <span className="text-faint hidden font-mono text-[12px] sm:inline">
                  · {row.note}
                </span>
              )}
            </span>
            <span className="border-line bg-surface-2 text-fg rounded-md border px-2 py-0.5 font-mono text-[12px]">
              {"live" in row && row.live ? <LiveValue value={Number(row.value)} /> : row.value}
              {row.unit && (
                <span className="text-faint">
                  {row.unit === "%" ? "" : " "}
                  {row.unit}
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>
      <figcaption className="border-line text-faint flex flex-wrap items-center gap-x-4 gap-y-1 border-t px-4 py-3 font-mono text-[11px] sm:px-5">
        {p.footer.map((f) => (
          <span key={f.k}>
            <span className="text-muted">{f.k}</span> {f.v}
          </span>
        ))}
        <span className="text-muted ml-auto flex items-center gap-1.5">
          <Logo className="size-3" /> Kilnlight
        </span>
      </figcaption>
    </figure>
  );
}
