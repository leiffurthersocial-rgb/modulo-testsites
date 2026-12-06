import Link from "next/link";
import { content } from "../content/site";
import { href } from "../lib/routes";
import { ButtonLink } from "../components/button";

/** Sits over the hero floor; the floor fades to the background colour at the top. */
export function SiteHeader() {
  const home = href("/");
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <nav className="wrap flex min-h-18 items-center justify-between gap-6" aria-label="Main">
        <Link href={home} className="t-display text-[1.7rem] leading-none">
          Ostrel
        </Link>
        <ul className="text-muted hidden gap-7 text-[15px] lg:flex">
          {content.nav.map((item) => (
            <li key={item.hash}>
              <Link href={`${home}#${item.hash}`} className="hover:text-fg transition-colors">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <ButtonLink href={`${home}#samples`} className="min-h-10 px-4 text-[14px]">
          {content.action}
        </ButtonLink>
      </nav>
    </header>
  );
}
