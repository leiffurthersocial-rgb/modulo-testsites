import Link from "next/link";
import { content } from "../content/site";
import { href } from "../lib/routes";

export function SiteHeader() {
  return (
    <header className="border-line bg-bg sticky top-0 z-30 border-b">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3"
        aria-label="Main"
      >
        <Link
          href={href("/")}
          className="font-display flex items-center gap-2 text-lg font-bold tracking-tight"
        >
          <span
            aria-hidden
            className="rounded-card bg-accent text-accent-fg grid size-6 place-items-center text-[11px]"
          >
            ∞
          </span>
          byteloop
        </Link>
        <ul className="flex items-center gap-5 text-[13px]">
          {content.nav.map((item) => (
            <li key={item.path}>
              <Link href={href(item.path)} className="underline-offset-4 hover:underline">
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href={href("/pricing")}
              className="rounded-card bg-fg text-bg hover:bg-accent px-3 py-1.5 transition-colors duration-150"
            >
              Sign up
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
