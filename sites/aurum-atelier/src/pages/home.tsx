import type { Metadata } from "next";
import { ButtonLink } from "../components/button";
import { Gem } from "../components/gem";
import { content } from "../content/site";
import { href } from "../lib/routes";

export const metadata: Metadata = { title: { absolute: "Aurum Atelier — Slow jewellery" } };

export default function HomePage() {
  const c = content.home;
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div className="mx-auto grid min-h-[min(100svh,960px)] max-w-7xl grid-cols-1 items-center gap-12 px-6 pt-32 pb-20 sm:px-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-accent text-[11px] tracking-[0.3em] uppercase">{c.eyebrow}</p>
            <h1 className="font-display mt-8 text-[clamp(3.25rem,9vw,8.5rem)] leading-[0.88] font-light tracking-[-0.02em]">
              {c.title[0]}
              <br />
              <em className="text-accent">{c.title[1]}</em>
            </h1>
            <p className="text-muted mt-10 max-w-md text-[15px] leading-relaxed">{c.body}</p>
            <div className="mt-12">
              <ButtonLink href={href(c.cta.path)}>{c.cta.label}</ButtonLink>
            </div>
          </div>
          <div className="relative mx-auto w-[min(78vw,440px)] lg:col-span-5">
            <Gem />
            <div aria-hidden className="border-line absolute -inset-8 -z-10 rounded-full border" />
            <div
              aria-hidden
              className="border-line/60 absolute -inset-20 -z-10 rounded-full border"
            />
          </div>
        </div>
      </section>

      <section className="border-line border-t">
        <ol className="mx-auto grid max-w-7xl grid-cols-1 px-6 sm:px-10 md:grid-cols-3">
          {c.pillars.map((p) => (
            <li
              key={p.n}
              className="reveal border-line py-14 md:border-l md:px-10 md:first:border-l-0 md:first:pl-0"
            >
              <span className="font-display text-accent text-3xl italic">{p.n}</span>
              <h2 className="font-display mt-6 text-3xl">{p.title}</h2>
              <p className="text-muted mt-3 max-w-xs text-[14px] leading-relaxed">{p.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-line bg-surface border-t">
        <figure className="reveal mx-auto max-w-4xl px-6 py-28 text-center sm:py-36">
          <blockquote className="font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-tight font-light italic">
            “{c.quote.text}”
          </blockquote>
          <figcaption className="text-muted mt-8 text-[11px] tracking-[0.3em] uppercase">
            {c.quote.by}
          </figcaption>
        </figure>
      </section>
    </>
  );
}
