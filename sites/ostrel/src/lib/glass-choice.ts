"use client";

import { useSyncExternalStore } from "react";
import type { GlassId } from "../content/site";

/**
 * The glass colour and finish the visitor picked, shared by the hero floor, the colour section
 * and the sample form: pick amber at the top and the sample form already says amber.
 */
type Choice = { colour: GlassId; finish: "polished" | "sandblasted" };

let choice: Choice = { colour: "sea", finish: "sandblasted" };
const listeners = new Set<() => void>();

export function setChoice(next: Partial<Choice>) {
  choice = { ...choice, ...next };
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useChoice() {
  return useSyncExternalStore(
    subscribe,
    () => choice,
    () => choice,
  );
}
