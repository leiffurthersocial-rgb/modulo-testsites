import { DemoNote } from "@modulo/core";
import { content } from "../content/site";

export function SiteFooter() {
  return (
    <footer className="border-line border-t">
      <div className="text-muted mx-auto flex max-w-7xl flex-col gap-3 px-6 py-10 text-[11px] tracking-[0.2em] uppercase sm:flex-row sm:justify-between sm:px-10">
        <p>{content.footer.legal}</p>
        <DemoNote className="[&_a:hover]:text-accent [&_a]:transition-colors [&_a]:duration-500" />
      </div>
    </footer>
  );
}
