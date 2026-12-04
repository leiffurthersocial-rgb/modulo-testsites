import type { Metadata } from "next";
import { ButtonLink } from "../components/button";
import { SignupForm } from "../components/signup-form";
import { content } from "../content/site";
import { href } from "../lib/routes";
import { TerminalWindow } from "../sections/terminal-window";

export const metadata: Metadata = {
  title: { absolute: "Byteloop — Event pipelines you can read" },
};

export default function HomePage() {
  const c = content.home;
  return (
    <>
      <section className="grid-paper border-line border-b">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 py-16 sm:py-24 lg:grid-cols-2">
          <div>
            <p className="rounded-card border-line bg-lime inline-block border px-2 py-1 text-[12px]">
              {c.badge}
            </p>
            <h1 className="font-display mt-6 text-[clamp(2.4rem,5.5vw,4.25rem)] leading-[1] font-bold tracking-[-0.03em]">
              {c.title}
            </h1>
            <p className="text-muted mt-6 max-w-lg text-[14px] leading-relaxed">{c.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={href(c.cta.path)}>{c.cta.label} →</ButtonLink>
              <ButtonLink href={href(c.secondary.path)} variant="ghost">
                {c.secondary.label}
              </ButtonLink>
            </div>
          </div>
          <TerminalWindow lines={c.terminal} />
        </div>
      </section>

      <section className="border-line border-b">
        <ul className="mx-auto grid max-w-6xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {c.features.map((f) => (
            <li
              key={f.k}
              className="border-line p-6 max-lg:border-b sm:odd:border-r lg:border-r lg:last:border-r-0"
            >
              <span className="text-accent text-[12px]">{f.k}</span>
              <h2 className="font-display mt-4 text-xl font-bold">{f.title}</h2>
              <p className="text-muted mt-2 text-[13px] leading-relaxed">{f.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="max-w-xl">
          <SignupForm copy={c.signup} />
        </div>
      </section>
    </>
  );
}
