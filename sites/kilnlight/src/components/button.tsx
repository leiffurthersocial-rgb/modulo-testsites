import Link from "next/link";
import type { ComponentProps } from "react";
import { cx } from "@modulo/core";

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: "light" | "ghost";
  size?: "md" | "sm";
};

export function ButtonLink({
  variant = "light",
  size = "md",
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cx(
        "ease-site inline-flex items-center justify-center gap-2 font-medium transition-[transform,background-color,border-color] duration-300 active:scale-[0.98]",
        size === "md"
          ? "h-11 rounded-[10px] px-5 text-[15px]"
          : "h-9 rounded-full px-4 text-[14px]",
        variant === "light"
          ? "btn-light hover:-translate-y-px"
          : "glass text-fg hover:border-fg/25",
        className,
      )}
      {...props}
    />
  );
}
