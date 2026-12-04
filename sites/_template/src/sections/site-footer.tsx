import { DemoNote } from "@modulo/core";
import { content } from "../content/site";

export function SiteFooter() {
  return (
    <footer className="border-line border-t">
      <div className="text-muted mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm sm:flex-row sm:justify-between">
        <p>{content.footer.legal}</p>
        <DemoNote className="[&_a:hover]:text-fg [&_a]:underline [&_a]:underline-offset-4" />
      </div>
    </footer>
  );
}
