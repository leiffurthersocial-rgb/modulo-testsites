import Link from "next/link";
import type { ComponentProps } from "react";
import { cx } from "@modulo/core";

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant };

type Variant = "solid" | "outline" | "light" | "light-outline";

const variants: Record<Variant, string> = {
  solid: "bg-accent text-accent-fg hover:bg-fg",
  outline: "border-fg/70 text-fg hover:border-accent hover:text-accent border",
  light: "bg-enclosure-fg text-enclosure hover:bg-surface",
  "light-outline": "border-enclosure-fg/60 text-enclosure-fg hover:border-enclosure-fg border",
};

export const buttonClass = (variant: Variant = "solid") =>
  cx(
    "rounded-card ease-site inline-flex min-h-11 items-center px-5 text-[15px] font-semibold transition-colors duration-150 [font-stretch:92%]",
    variants[variant],
  );

/** One button pair for the whole site: solid engineer's blue or an outline; light versions for the dark hero. */
export function ButtonLink({ variant = "solid", className, ...props }: ButtonLinkProps) {
  return <Link className={cx(buttonClass(variant), className)} {...props} />;
}
