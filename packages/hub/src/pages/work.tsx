import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { existsSync } from "node:fs";
import { getSite, visibleSites } from "@modulo/registry";
import { StatusBadge } from "../components/status-badge";
import { Thumb } from "../components/thumb";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return visibleSites().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const site = getSite((await params).slug);
  if (!site) return {};
  return { title: site.name, description: `Case study: ${site.tagline}` };
}

export default async function WorkPage({ params }: Props) {
  const site = getSite((await params).slug);
  if (!site) notFound();
  const siteHref = `/s/${site.slug}`;
  const mobile = `/thumbs/${site.slug}-mobile.jpg`;
  // Build-time check only (page is statically generated).
  const hasMobile = site.hasThumbnail && existsSync(`${process.cwd()}/public${mobile}`);

  const facts: Array<[string, string]> = [
    ["Industry", site.industry],
    ["Year", String(site.year)],
    ["Languages", site.languages.join(", ").toUpperCase()],
    ["Pages", String(site.pages.length)],
  ];

  return (
    <article className="mx-auto max-w-[1600px] px-5 pt-12 sm:px-8 sm:pt-16">
      <nav
        aria-label="Breadcrumb"
        className="text-ink-3 font-mono text-[11px] tracking-wide uppercase"
      >
        <Link href="/#index" className="hover:text-ink">
          ← Index
        </Link>
      </nav>

      <header className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-4">
        <div className="flex flex-col gap-3">
          <StatusBadge status={site.status} />
          <span aria-hidden className="h-1 w-16" style={{ background: site.accent }} />
        </div>
        <div className="lg:col-span-3">
          <h1 className="text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.95] font-medium tracking-[-0.04em]">
            {site.name}
          </h1>
          <p className="text-ink-2 mt-4 max-w-[48ch] text-xl">{site.tagline}</p>
          {/* Plain <a>: /s/* uses a different root layout, so this must be a full navigation. */}
          <a
            href={siteHref}
            className="bg-ink text-paper mt-8 inline-flex items-center gap-3 px-5 py-3 text-sm font-medium transition-opacity hover:opacity-85"
          >
            Open site <span aria-hidden>↗</span>
          </a>
        </div>
      </header>

      <div className="mt-14">
        <Thumb site={site} priority sizes="100vw" />
      </div>

      <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-4">
        <dl className="grid grid-cols-2 content-start gap-6 self-start font-mono text-[11px] tracking-wide uppercase lg:sticky lg:top-20 lg:grid-cols-1">
          {facts.map(([k, v]) => (
            <div key={k} className="border-rule border-t pt-3">
              <dt className="text-ink-3">{k}</dt>
              <dd className="text-ink mt-1">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="space-y-14 lg:col-span-3">
          {site.concept && (
            <section>
              <h2 className="text-ink-3 font-mono text-[11px] tracking-wide uppercase">Concept</h2>
              <p className="mt-3 max-w-[62ch] text-[19px] leading-relaxed">{site.concept}</p>
            </section>
          )}

          <section>
            <h2 className="text-ink-3 font-mono text-[11px] tracking-wide uppercase">Stack</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {site.stack.map((s) => (
                <li key={s} className="border-rule rounded-full border px-3 py-1 text-[13px]">
                  {s}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-ink-3 font-mono text-[11px] tracking-wide uppercase">Pages</h2>
            <ol className="divide-rule border-rule mt-3 divide-y border-y">
              {site.pages.map((p, i) => {
                const url = `${siteHref}${(p.examples?.[0] ?? p.path) === "/" ? "" : (p.examples?.[0] ?? p.path)}`;
                return (
                  <li key={p.path}>
                    <a
                      href={url}
                      className="hover:bg-card grid grid-cols-[3rem_1fr_auto] items-baseline py-3"
                    >
                      <span className="text-ink-3 font-mono text-[11px]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[15px]">{p.title}</span>
                      <span className="text-ink-3 font-mono text-[11px]">{p.path}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </section>

          {hasMobile && (
            <section>
              <h2 className="text-ink-3 font-mono text-[11px] tracking-wide uppercase">Mobile</h2>
              <div className="border-rule mt-3 w-[min(320px,70%)] overflow-hidden border">
                <Image
                  src={mobile}
                  alt={`${site.name} on a phone-sized screen`}
                  width={390}
                  height={844}
                />
              </div>
            </section>
          )}

          <section>
            <h2 className="text-ink-3 font-mono text-[11px] tracking-wide uppercase">
              Credits &amp; sources
            </h2>
            <ul className="divide-rule border-rule mt-3 divide-y border-y text-[14px]">
              {site.credits.map((c) => (
                <li
                  key={c.what}
                  className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[1fr_1fr_auto]"
                >
                  <span>{c.what}</span>
                  <span className="text-ink-2">
                    {c.url ? (
                      <a
                        href={c.url}
                        rel="noreferrer"
                        target="_blank"
                        className="underline underline-offset-4"
                      >
                        {c.author}
                      </a>
                    ) : (
                      c.author
                    )}
                  </span>
                  <span className="text-ink-3 font-mono text-[11px] uppercase">{c.license}</span>
                </li>
              ))}
            </ul>
            <p className="text-ink-3 mt-4 text-[13px]">
              {site.name} is a fictional company. Any resemblance to a real business is
              coincidental.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
