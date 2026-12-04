import type { Metadata } from "next";
import { Gem } from "../components/gem";
import { content } from "../content/site";

export const metadata: Metadata = { title: "Collection" };

export default function CollectionPage() {
  const c = content.collection;
  return (
    <section className="mx-auto max-w-7xl px-6 pt-40 pb-28 sm:px-10">
      <header className="max-w-2xl">
        <h1 className="font-display text-[clamp(2.75rem,6vw,5rem)] leading-none font-light">
          {c.title}
        </h1>
        <p className="text-muted mt-6 text-[15px] leading-relaxed">{c.intro}</p>
      </header>
      <ul className="bg-line mt-20 grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-3">
        {c.items.map((item) => (
          <li key={item.name} className="reveal bg-bg p-10">
            <Gem className="mx-auto w-40" hue={item.hue} />
            <div className="border-line mt-10 flex items-baseline justify-between gap-4 border-t pt-4">
              <h2 className="font-display text-2xl">{item.name}</h2>
              <p className="text-accent text-[13px] tabular-nums">{item.price}</p>
            </div>
            <p className="text-muted mt-1 text-[11px] tracking-[0.2em] uppercase">
              {item.material}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
