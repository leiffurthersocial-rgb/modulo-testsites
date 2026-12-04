import { cx } from "@modulo/core";

/** CSS-only gold "gem" artwork (no images). */
export function Gem({ className, hue = 0 }: { className?: string; hue?: number }) {
  return (
    <div
      aria-hidden
      className={cx("gem aspect-square rounded-full", className)}
      style={{ filter: `hue-rotate(${hue}deg)` }}
    />
  );
}
