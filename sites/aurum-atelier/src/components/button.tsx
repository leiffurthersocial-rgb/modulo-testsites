import Link from "next/link";
import type { ComponentProps } from "react";
import { cx } from "@modulo/core";

export function ButtonLink({ className, children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cx(
        "group border-accent text-fg ease-site hover:text-accent inline-flex items-center gap-4 border-b pb-2 text-[11px] tracking-[0.3em] uppercase transition-colors duration-700",
        className,
      )}
      {...props}
    >
      {children}
      <span
        aria-hidden
        className="ease-site transition-transform duration-700 group-hover:translate-x-1"
      >
        →
      </span>
    </Link>
  );
}
