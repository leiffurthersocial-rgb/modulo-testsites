import Link from "next/link";
import { DemoNote } from "@modulo/core";
import { Logo } from "../components/logo";
import { content } from "../content/site";
import { href } from "../lib/routes";

export function SiteFooter() {
  return (
    <footer className="border-line border-t">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="flex items-center gap-2 font-semibold">
            <Logo className="size-4" /> Kilnlight
          </p>
          <p className="text-faint mt-3 text-[13px]">{content.footer.legal}</p>
          <DemoNote className="text-faint [&_a]:decoration-line [&_a:hover]:text-fg mt-1 font-mono text-[12px] [&_a]:underline [&_a]:underline-offset-4" />
        </div>
        <nav aria-label="Footer">
          <ul className="text-muted grid grid-cols-2 gap-x-10 gap-y-2 text-[14px]">
            {content.nav.map((item) => (
              <li key={item.path}>
                <Link href={href(item.path)} className="hover:text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
