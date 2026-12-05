"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@modulo/core/client";

/**
 * A number that drifts a little every few seconds, like a live reading.
 * Server HTML shows the base value; under reduced motion it never changes.
 */
export function LiveValue({
  value,
  spread = 0.3,
  decimals = 1,
}: {
  value: number;
  spread?: number;
  decimals?: number;
}) {
  const reduced = useReducedMotion();
  const [v, setV] = useState(value);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setV(Math.max(0, value + (Math.random() * 2 - 1) * spread));
    }, 2200);
    return () => window.clearInterval(id);
  }, [reduced, value, spread]);

  return <span className="tabular-nums">{(reduced ? value : v).toFixed(decimals)}</span>;
}
