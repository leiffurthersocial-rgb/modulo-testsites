import { DemoNote } from "@modulo/core";
import { content } from "../content/site";

export function SiteFooter() {
  const f = content.footer;
  return (
    <footer className="bg-fg text-bg">
      <div className="wrap flex flex-col gap-3 py-10 text-[15px] sm:flex-row sm:items-center sm:justify-between">
        <p className="t-display text-[1.3rem] tracking-[0.04em] uppercase">Fennick Lido</p>
        <p>
          <a href={`mailto:${f.email}`} className="underline underline-offset-4">
            {f.email}
          </a>
        </p>
        <div className="flex flex-col gap-1 text-[14px] sm:items-end">
          <p>{f.legal}</p>
          <DemoNote className="[&_a]:underline [&_a]:underline-offset-4" />
        </div>
      </div>
    </footer>
  );
}
