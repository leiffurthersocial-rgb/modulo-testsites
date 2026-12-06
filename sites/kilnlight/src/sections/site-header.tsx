import Link from "next/link";
import { ButtonLink } from "../components/button";
import { Logo } from "../components/logo";
import { content } from "../content/site";
import { href } from "../lib/routes";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-30 px-3 pt-4 sm:pt-6">
      <nav
        aria-label="Main"
        className="glass mx-auto flex w-full max-w-[720px] items-center gap-1 rounded-full py-1.5 pr-1.5 pl-4 shadow-[0_10px_40px_-10px_rgb(0_0_0/0.7)]"
      >
        <Link
          href={href("/")}
          className="mr-auto flex items-center gap-2 text-[16px] font-semibold tracking-tight"
        >
          <Logo />
          Kilnlight
        </Link>
        <ul className="flex items-center">
          {content.nav.map((item) => (
            <li key={item.path} className={item.path === "/pricing" ? "" : "max-md:hidden"}>
              <Link
                href={href(item.path)}
                className="text-muted hover:text-fg rounded-full px-3 py-2 text-[14px] transition-colors duration-200"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <ButtonLink href={href(content.headerCta.path)} size="sm" className="ml-2">
          {content.headerCta.label}
        </ButtonLink>
      </nav>
    </header>
  );
}
