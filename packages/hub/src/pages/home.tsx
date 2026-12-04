import type { Metadata } from "next";
import { facets, visibleSites } from "@modulo/registry";
import { SiteIndex } from "../components/site-index";

export const metadata: Metadata = { title: { absolute: "Modulo: Testsites" } };

export default function HubHome() {
  const sites = visibleSites();
  const industries = new Set(sites.map((s) => s.industry)).size;
  return (
    <>
      <section className="mx-auto max-w-[1600px] px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-4">
          <p className="text-ink-3 font-mono text-[11px] tracking-wide uppercase">(Portfolio)</p>
          <div className="lg:col-span-3">
            <h1 className="max-w-[18ch] text-[clamp(2.5rem,6.5vw,6.25rem)] leading-[0.95] font-medium tracking-[-0.04em]">
              Websites for companies that don’t exist.
            </h1>
            <p className="text-ink-2 mt-8 max-w-[52ch] text-[17px] leading-relaxed">
              Each one is a separate build: its own type, tokens, components and motion, made from a
              single brief. The index stays quiet so the work can be loud.
            </p>
          </div>
        </div>
        <dl className="border-rule mt-16 grid grid-cols-3 border-t pt-4 font-mono text-[11px] tracking-wide uppercase lg:ml-[25%]">
          {[
            ["Sites", sites.length],
            ["Industries", industries],
            ["Live", sites.filter((s) => s.status === "live").length],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-ink-3">{k}</dt>
              <dd className="mt-1 font-sans text-3xl font-medium tracking-tight normal-case tabular-nums">
                {String(v).padStart(2, "0")}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <SiteIndex sites={sites} facets={facets(sites)} />
    </>
  );
}
