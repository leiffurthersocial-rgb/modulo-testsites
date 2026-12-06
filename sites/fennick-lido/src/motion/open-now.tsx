"use client";

import { useMounted } from "@modulo/core/client";
import { content } from "../content/site";

/** "Open now" from the visitor's own clock. Renders nothing on the server, so no mismatch. */
export function OpenNow() {
  const mounted = useMounted();
  if (!mounted) return <span className="inline-block min-h-8" aria-hidden />;
  const now = new Date();
  const h = now.getHours() + now.getMinutes() / 60;
  const { from, to } = content.hero.open;
  const open = h >= from && h < to;
  return (
    <span
      className={`inline-flex min-h-8 items-center rounded-full px-3 text-[15px] font-bold ${open ? "bg-sun text-fg" : "bg-surface text-fg border-line border"}`}
    >
      {open
        ? "Open now, until 21:00"
        : h < from
          ? "Opens at 06:30 today"
          : "Closed now, opens at 06:30"}
    </span>
  );
}
