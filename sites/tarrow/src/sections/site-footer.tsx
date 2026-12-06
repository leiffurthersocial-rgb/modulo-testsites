import { DemoNote } from "@modulo/core";
import { content } from "../content/site";

/** Footer laid out like the title block in the corner of a drawing: real fields, one cell each. */
export function SiteFooter() {
  const f = content.footer;
  const cells = [
    { term: "Company", value: f.company },
    { term: "Workshop", value: f.address },
    { term: "Hours", value: f.hours },
    {
      term: "Quotes",
      value: (
        <a href={`mailto:${f.email}`} className="underline-offset-4 hover:underline">
          {f.email}
        </a>
      ),
    },
  ];
  return (
    <footer className="wrap pt-16 pb-10">
      <dl className="border-fg/80 grid border sm:grid-cols-2 lg:grid-cols-4">
        {cells.map((c) => (
          <div
            key={c.term}
            className="border-fg/80 border-b px-4 py-3 last:border-b-0 lg:border-r lg:border-b-0 lg:last:border-r-0 sm:[&:nth-child(odd)]:border-r"
          >
            <dt className="text-muted text-[13px]">{c.term}</dt>
            <dd className="mt-0.5 text-[15px] font-medium">{c.value}</dd>
          </div>
        ))}
      </dl>
      <div className="text-muted mt-4 flex flex-col gap-1 text-[13px] sm:flex-row sm:justify-between">
        <p>{f.legal}</p>
        <DemoNote className="[&_a:hover]:text-fg [&_a]:underline [&_a]:underline-offset-4" />
      </div>
    </footer>
  );
}
