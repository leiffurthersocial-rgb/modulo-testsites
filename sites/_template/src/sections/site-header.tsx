import Link from "next/link";
import site from "../../site.config";
import { content } from "../content/site";
import { href } from "../lib/routes";

export function SiteHeader() {
  return (
    <header className="border-line border-b">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
        aria-label="Main"
      >
        <Link href={href("/")} className="font-display text-lg font-semibold">
          {site.name}
        </Link>
        <ul className="flex gap-6 text-sm">
          {content.nav.map((item) => (
            <li key={item.path}>
              <Link href={href(item.path)} className="text-muted hover:text-fg">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
