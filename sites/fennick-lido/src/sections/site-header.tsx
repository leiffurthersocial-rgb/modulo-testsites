import Link from "next/link";
import { content } from "../content/site";
import { href } from "../lib/routes";

export function SiteHeader() {
  const home = href("/");
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <nav aria-label="Main" className="wrap flex min-h-18 items-center justify-between gap-6">
        <Link
          href={home}
          className="t-display text-[1.5rem] leading-none tracking-[0.04em] uppercase"
        >
          Fennick Lido
        </Link>
        <ul className="hidden gap-7 text-[15px] font-semibold md:flex">
          {content.nav.map((item) => (
            <li key={item.hash}>
              <Link href={`${home}#${item.hash}`} className="underline-offset-4 hover:underline">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href={`${home}#prices`}
          className="bg-accent text-accent-fg hover:bg-fg inline-flex min-h-10 items-center rounded-full px-5 text-[15px] font-bold transition-colors"
        >
          {content.action}
        </Link>
      </nav>
    </header>
  );
}
