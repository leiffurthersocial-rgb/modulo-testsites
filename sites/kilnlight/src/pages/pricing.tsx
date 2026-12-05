import type { Metadata } from "next";
import { cx } from "@modulo/core";
import { Aurora } from "../components/aurora";
import { QuoteForm } from "../components/quote-form";
import { content } from "../content/site";

export const metadata: Metadata = { title: "Pricing" };

export default function PricingPage() {
  const c = content.pricing;
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <Aurora className="opacity-70" />
        <div
          aria-hidden
          className="to-bg pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-b from-transparent"
        />
        <div className="relative mx-auto max-w-6xl px-5 pt-36 pb-16 text-center sm:pt-44">
          <h1 className="mx-auto max-w-3xl text-[clamp(2.4rem,6vw,4.25rem)] leading-[1.02] font-semibold tracking-[-0.045em]">
            {c.title}
          </h1>
          <p className="text-muted mx-auto mt-5 max-w-xl text-[17px]">{c.intro}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <ul className="grid gap-4 md:grid-cols-3">
          {c.plans.map((p) => (
            <li
              key={p.name}
              className={cx(
                "rounded-card relative flex flex-col border p-7",
                p.highlight ? "border-accent/40 bg-accent/[0.07]" : "border-line bg-surface",
              )}
            >
              {p.highlight && (
                <span className="bg-accent text-accent-fg absolute -top-3 left-7 rounded-full px-2.5 py-0.5 text-[12px] font-medium">
                  Most chosen
                </span>
              )}
              <h2 className="text-[17px] font-semibold">{p.name}</h2>
              <p className="text-faint mt-1 font-mono text-[12px]">{p.capacity}</p>
              <p className="mt-6 text-[40px] leading-none font-semibold tracking-tight">
                {p.price}
              </p>
              <p className="text-muted mt-2 text-[14px]">{p.note}</p>
              <ul className="border-line mt-6 space-y-2.5 border-t pt-6 text-[14px]">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <span aria-hidden className="bg-accent mt-[7px] size-1.5 shrink-0 rotate-45" />
                    {f}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="text-faint mt-6 text-center font-mono text-[12px]">{c.note}</p>
      </section>

      <section id="quote" className="border-line scroll-mt-24 border-t">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-24 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-[clamp(1.9rem,4vw,2.75rem)] leading-[1.05] font-semibold tracking-[-0.035em]">
              {c.form.title}
            </h2>
            <p className="text-muted mt-4 max-w-sm text-[16px]">{c.form.body}</p>
          </div>
          <div className="glass rounded-[18px] p-6 sm:p-8">
            <QuoteForm />
          </div>
        </div>
      </section>

      <section id="faq" className="border-line scroll-mt-24 border-t">
        <div className="mx-auto max-w-3xl px-5 py-24">
          <h2 className="text-[clamp(1.9rem,4vw,2.75rem)] font-semibold tracking-[-0.035em]">
            Questions
          </h2>
          <div className="divide-line border-line mt-10 divide-y border-y">
            {c.faq.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[17px] font-medium [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span
                    aria-hidden
                    className="text-accent transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="text-muted mt-3 max-w-2xl text-[15px] leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
