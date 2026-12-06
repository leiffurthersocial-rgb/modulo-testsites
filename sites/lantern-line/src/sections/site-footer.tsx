import { DemoNote } from "@modulo/core";
import { content } from "../content/site";

export function SiteFooter() {
  const f = content.footer;
  return (
    <footer className="border-line border-t">
      <div className="wrap text-muted flex flex-col gap-2 py-10 text-[14px] sm:flex-row sm:justify-between">
        <p>
          {f.legal}.{" "}
          <a href={`mailto:${f.contact}`} className="hover:text-fg underline underline-offset-4">
            {f.contact}
          </a>
        </p>
        <DemoNote className="[&_a:hover]:text-fg [&_a]:underline [&_a]:underline-offset-4" />
      </div>
    </footer>
  );
}
