import Link from "next/link";
import type { ComponentProps } from "react";
import { cx } from "@modulo/core";

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: "solid" | "ghost" };

export function ButtonLink({ variant = "solid", className, ...props }: ButtonLinkProps) {
  return (
    <Link
      className={cx(
        "rounded-card border-line ease-site inline-flex items-center gap-2 border px-4 py-2.5 text-[13px] font-medium transition-[translate,box-shadow] duration-150",
        "hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_0_var(--site-fg)]",
        variant === "solid" ? "bg-accent text-accent-fg" : "bg-surface",
        className,
      )}
      {...props}
    />
  );
}
