import Link from "next/link";
import { content } from "../content/site";
import { href } from "../lib/routes";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 sm:px-10"
        aria-label="Main"
      >
        <Link href={href("/")} className="font-display text-2xl tracking-wide">
          Aurum <em className="text-accent">Atelier</em>
        </Link>
        <ul className="flex gap-8 text-[11px] tracking-[0.25em] uppercase">
          {content.nav.map((item) => (
            <li key={item.path}>
              <Link
                href={href(item.path)}
                className="text-muted hover:text-fg transition-colors duration-500"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
