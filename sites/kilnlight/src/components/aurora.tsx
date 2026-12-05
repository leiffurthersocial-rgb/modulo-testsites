import { cx } from "@modulo/core";

/** Decorative aurora background (CSS only). Parent must be `relative` + `overflow-hidden`. */
export function Aurora({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cx("aurora", className)}>
      <span className="a1" />
      <span className="a2" />
      <span className="a3" />
      <span className="a4" />
    </div>
  );
}
