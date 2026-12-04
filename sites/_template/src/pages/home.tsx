import type { Metadata } from "next";
import { ButtonLink } from "../components/button";
import { content } from "../content/site";
import { href } from "../lib/routes";

export const metadata: Metadata = { title: { absolute: "__NAME__" } };

export default function HomePage() {
  const c = content.home;
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <p className="text-accent text-sm font-medium tracking-wide uppercase">{c.eyebrow}</p>
      <h1 className="font-display mt-4 max-w-3xl text-4xl leading-tight font-semibold sm:text-6xl">
        {c.title}
      </h1>
      <p className="text-muted mt-6 max-w-xl text-lg">{c.body}</p>
      <div className="mt-10">
        <ButtonLink href={href(c.cta.path)}>{c.cta.label}</ButtonLink>
      </div>
    </section>
  );
}
