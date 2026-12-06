import { cx } from "@modulo/core";
import { Icon } from "../components/icon";
import { Logo } from "../components/logo";
import { content } from "../content/site";

/** A static illustration of the Kilnlight app: the product as the hero image. */
export function EnergyPanel() {
  const p = content.home.panel;
  return (
    <figure
      aria-label={p.label}
      className="glass mx-auto w-full max-w-[600px] overflow-hidden rounded-[18px] text-left shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8)]"
    >
      <div className="border-line flex items-center justify-between border-b px-5 py-3.5">
        <span className="text-[16px] font-semibold">{p.title}</span>
        <Logo className="text-muted size-4" />
      </div>
      <ul className="p-2 tabular-nums">
        {p.rows.map((row) => (
          <li
            key={row.label}
            className={cx(
              "flex items-center gap-3 rounded-[10px] px-3 py-3",
              "active" in row && row.active && "bg-accent/10",
            )}
          >
            <Icon
              name={row.icon}
              className={cx(
                "size-5 shrink-0",
                "active" in row && row.active ? "text-accent" : "text-muted",
              )}
            />
            <span className="flex-1 text-[15px]">
              {row.label}
              {"note" in row && (
                <span className="text-muted hidden text-[14px] sm:inline">, {row.note}</span>
              )}
            </span>
            <span className="text-[17px] font-semibold">
              {row.value}
              {row.unit && (
                <span className="text-muted text-[14px] font-normal">
                  {row.unit === "%" ? "" : " "}
                  {row.unit}
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>
      <figcaption className="border-line text-muted flex flex-wrap gap-x-6 gap-y-1 border-t px-5 py-3 text-[14px] tabular-nums">
        {p.footer.map((f) => (
          <span key={f.k}>
            {f.k} <span className="text-fg font-medium">{f.v}</span>
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
