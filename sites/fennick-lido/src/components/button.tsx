import Link from "next/link";
import type { ComponentProps } from "react";
import { cx } from "@modulo/core";

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: "solid" | "ghost" };

export function ButtonLink({ variant = "solid", className, ...props }: ButtonLinkProps) {
  return (
    <Link
      className={cx(
        "rounded-card ease-site inline-flex items-center gap-2 px-5 py-3 text-sm font-medium transition-colors duration-200",
        variant === "solid"
          ? "bg-accent text-accent-fg hover:opacity-90"
          : "border-line hover:border-fg border",
        className,
      )}
      {...props}
    />
  );
}
