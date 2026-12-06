import Link from "next/link";
import { content } from "../content/site";
import { href } from "../lib/routes";

export function SiteHeader() {
  const home = href("/");
  return (
    <header className="border-line border-b">
      <nav aria-label="Main" className="wrap flex min-h-16 items-center justify-between gap-6">
        <Link href={home} className="t-display text-[1.6rem] leading-none">
          Lantern Line
        </Link>
        <ul className="text-muted hidden gap-7 text-[15px] md:flex">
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
        <Link
          href={`${home}#book`}
          className="bg-accent text-accent-fg rounded-card inline-flex min-h-10 items-center px-4 text-[15px] font-bold transition-[filter] hover:brightness-110"
        >
          {content.action}
        </Link>
      </nav>
    </header>
  );
}
