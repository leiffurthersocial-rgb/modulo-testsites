import { DemoNote } from "@modulo/core";
import { content } from "../content/site";

export function SiteFooter() {
  const f = content.footer;
  return (
    <footer className="border-line border-t">
      <div className="wrap text-muted grid gap-6 py-10 text-[15px] sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="t-display text-fg text-[2rem]">Ostrel</p>
          <p className="mt-2">
            {f.address}. {f.hours}.{" "}
            <a href={`mailto:${f.email}`} className="hover:text-fg underline underline-offset-4">
              {f.email}
            </a>
          </p>
        </div>
        <div className="flex flex-col gap-1 sm:items-end">
          <p>{f.legal}</p>
          <DemoNote className="[&_a:hover]:text-fg [&_a]:underline [&_a]:underline-offset-4" />
        </div>
      </div>
    </footer>
  );
}
