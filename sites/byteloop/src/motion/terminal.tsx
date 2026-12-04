"use client";

import { motion } from "motion/react";
import { useMounted, useReducedMotion } from "@modulo/core/client";

const tone = (line: string) => (line.startsWith("$") ? "text-lime" : "text-bg/75");

/**
 * Animated terminal. Server HTML shows every line (fast LCP, no layout shift, works without JS).
 * After hydration, unless reduced motion is on, the list remounts and "types" itself.
 * Loaded with next/dynamic so Motion ships only where this is used.
 */
export default function Terminal({ lines }: { lines: readonly string[] }) {
  const reduced = useReducedMotion();
  const mounted = useMounted();
  const animate = mounted && !reduced;
  return (
    <ol key={animate ? "anim" : "static"} className="space-y-1">
      {lines.map((line, i) => (
        <motion.li
          key={i}
          initial={animate ? { opacity: 0, x: -6 } : false}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 + i * 0.22, duration: 0.18, ease: [0.3, 0, 0, 1] }}
          className={tone(line)}
        >
          {line}
        </motion.li>
      ))}
    </ol>
  );
}
