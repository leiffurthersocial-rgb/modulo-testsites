import type { ComponentPropsWithoutRef } from "react";
import { DEMO_LABEL } from "./seo";

export interface DemoNoteProps extends Omit<ComponentPropsWithoutRef<"p">, "children"> {
  /** Link back to the hub. Plain <a>, so it is a full navigation (different root layout). */
  hubHref?: string;
  label?: string;
}

/**
 * The mandatory "fictional demo" note. Unstyled on purpose: each site styles it
 * with its own classes so it fits the design. Do not remove it from a site.
 */
export function DemoNote({ hubHref = "/", label = DEMO_LABEL, ...rest }: DemoNoteProps) {
  return (
    <p data-demo-note="" {...rest}>
      <a href={hubHref}>{label}</a>
    </p>
  );
}
