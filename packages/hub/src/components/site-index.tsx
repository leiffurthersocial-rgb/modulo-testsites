"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { RegistryEntry } from "@modulo/registry";
import { StatusBadge } from "./status-badge";
import { Thumb } from "./thumb";

type Facet = "industry" | "tag" | "stack";
type Filter = { facet: Facet; value: string } | null;

interface Props {
  sites: RegistryEntry[];
  facets: { industries: string[]; tags: string[]; stack: string[] };
}

function matches(site: RegistryEntry, f: Filter) {
  if (!f) return true;
  if (f.facet === "industry") return site.industry === f.value;
  if (f.facet === "tag") return site.tags.includes(f.value);
  return site.stack.includes(f.value);
}

export function SiteIndex({ sites, facets }: Props) {
  const [filter, setFilter] = useState<Filter>(null);
  const shown = useMemo(() => sites.filter((s) => matches(s, filter)), [sites, filter]);

  const groups: Array<{ facet: Facet; label: string; values: string[] }> = [
    { facet: "industry", label: "Industry", values: facets.industries },
    { facet: "tag", label: "Tag", values: facets.tags },
    { facet: "stack", label: "Stack", values: facets.stack },
  ];

  return (
    <section id="index" aria-labelledby="index-title" className="scroll-mt-16">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        <div className="border-ink grid grid-cols-1 gap-6 border-t pt-4 lg:grid-cols-4">
          <h2 id="index-title" className="font-mono text-[11px] tracking-wide uppercase">
            Index <span className="text-ink-3">({String(shown.length).padStart(2, "0")})</span>
          </h2>
          <div className="flex flex-col gap-3 lg:col-span-3" role="group" aria-label="Filter sites">
            {groups.map((g) => (
              <div key={g.facet} className="flex flex-wrap items-baseline gap-x-1 gap-y-1.5">
                <span className="text-ink-3 w-20 shrink-0 font-mono text-[10px] tracking-wider uppercase">
                  {g.label}
                </span>
                {g.values.map((v) => {
                  const active = filter?.facet === g.facet && filter.value === v;
                  return (
                    <button
                      key={v}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFilter(active ? null : { facet: g.facet, value: v })}
                      className="border-rule text-ink-2 hover:border-ink hover:text-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper rounded-full border px-2.5 py-1 text-[12px] transition-colors duration-200"
                    >
                      {v}
                    </button>
                  );
                })}
              </div>
            ))}
            {filter && (
              <button
                type="button"
                onClick={() => setFilter(null)}
                className="text-ink-2 hover:text-ink self-start font-mono text-[10px] tracking-wider uppercase underline underline-offset-4"
              >
                Clear filter
              </button>
            )}
          </div>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
          {shown.map((site, i) => (
            <li key={site.slug} data-site-card={site.slug}>
              <Link
                href={`/work/${site.slug}`}
                className="group block focus-visible:outline-offset-4"
              >
                <Thumb
                  site={site}
                  priority={i < 3}
                  sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
                <div className="border-rule mt-3 grid grid-cols-[auto_1fr_auto] items-baseline gap-x-3 border-t pt-3">
                  <span className="text-ink-3 font-mono text-[11px]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-[17px] leading-tight font-medium tracking-tight">
                      <span
                        aria-hidden
                        className="mr-2 inline-block size-2 translate-y-[-2px] rounded-full"
                        style={{ background: site.accent }}
                      />
                      {site.name}
                    </h3>
                    <p className="text-ink-2 mt-1 text-[13px]">{site.tagline}</p>
                  </div>
                  <span className="text-ink-3 font-mono text-[11px]">{site.year}</span>
                </div>
                <div className="mt-3 flex items-center justify-between pl-8">
                  <span className="text-ink-3 font-mono text-[10px] tracking-wider uppercase">
                    {site.industry}
                  </span>
                  <StatusBadge status={site.status} />
                </div>
              </Link>
            </li>
          ))}
        </ul>
        {shown.length === 0 && <p className="text-ink-2 mt-10">No sites match this filter.</p>}
      </div>
    </section>
  );
}
