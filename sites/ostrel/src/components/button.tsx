import Link from "next/link";
import type { ComponentProps } from "react";
import { cx } from "@modulo/core";

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: "solid" | "ghost" };

export const buttonClass = (variant: "solid" | "ghost" = "solid") =>
  cx(
    "rounded-card ease-site inline-flex min-h-12 items-center justify-center px-5 text-[15px] font-semibold transition-[background-color,border-color,box-shadow] duration-200",
    variant === "solid"
      ? "bg-accent text-accent-fg shadow-[0_0_32px_-8px_var(--site-accent)] hover:bg-fg"
      : "border-fg/35 text-fg hover:border-fg border",
  );

/** Sea-glass solid for the main action, a hairline outline for the second. */
export function ButtonLink({ variant = "solid", className, ...props }: ButtonLinkProps) {
  return <Link className={cx(buttonClass(variant), className)} {...props} />;
}
