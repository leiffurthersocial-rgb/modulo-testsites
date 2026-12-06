import Link from "next/link";
import { content } from "../content/site";
import { href } from "../lib/routes";
import { ButtonLink } from "../components/button";

export function SiteHeader() {
  const home = href("/");
  return (
    <header className="border-line border-b">
      <nav className="wrap flex min-h-16 items-center justify-between gap-6" aria-label="Main">
        <Link
          href={home}
          className="text-[1.35rem] leading-none font-[750] tracking-[-0.01em] [font-stretch:125%]"
        >
          Tarrow
        </Link>
        <ul className="text-muted hidden gap-7 text-[15px] lg:flex">
          {content.nav.map((item) => (
            <li key={item.hash}>
              <Link
                href={`${home}#${item.hash}`}
                className="hover:text-fg underline-offset-4 hover:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <ButtonLink href={`${home}#quote`} className="min-h-10 px-4 text-sm">
          {content.action}
        </ButtonLink>
      </nav>
    </header>
  );
}
