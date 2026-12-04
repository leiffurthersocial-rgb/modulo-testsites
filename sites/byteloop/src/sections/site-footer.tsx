import { DemoNote } from "@modulo/core";
import { content } from "../content/site";

export function SiteFooter() {
  return (
    <footer className="border-line border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-[12px] sm:flex-row sm:justify-between">
        <p className="text-muted">{content.footer.legal}</p>
        <DemoNote className="[&_a]:bg-lime [&_a:hover]:bg-fg [&_a:hover]:text-bg [&_a]:px-1.5 [&_a]:py-0.5" />
      </div>
    </footer>
  );
}
