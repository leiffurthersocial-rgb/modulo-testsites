import Link from "next/link";
import type { ComponentProps } from "react";
import { cx } from "@modulo/core";

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: "solid" | "outline" };

export const buttonClass = (variant: "solid" | "outline" = "solid") =>
  cx(
    "rounded-card ease-site inline-flex min-h-11 items-center px-5 text-[15px] font-semibold transition-colors duration-150 [font-stretch:92%]",
    variant === "solid"
      ? "bg-accent text-accent-fg hover:bg-fg"
      : "border-fg/70 text-fg hover:border-accent hover:text-accent border",
  );

/** One button pair for the whole site: solid engineer's blue, or an outline. */
export function ButtonLink({ variant = "solid", className, ...props }: ButtonLinkProps) {
  return <Link className={cx(buttonClass(variant), className)} {...props} />;
}
