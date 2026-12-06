"use client";

import { useState, type FormEvent } from "react";
import { mockSubmit } from "@modulo/core";
import { content } from "../content/site";

const field =
  "mt-1.5 block min-h-12 w-full rounded-[10px] border-2 border-line bg-surface px-3 text-[16px] text-fg focus:border-accent";

/** Buy a swim ahead (mockSubmit: nothing is sent or charged). */
export function BuyForm() {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    const res = await mockSubmit(new FormData(form));
    setMessage(res.message);
    setState("done");
    form.reset();
  }

  return (
    <form
      onSubmit={onSubmit}
      className="bg-water mt-8 grid gap-4 rounded-[14px] p-5 sm:grid-cols-[1fr_7rem_auto] sm:items-end"
    >
      <label className="text-[15px] font-bold">
        Ticket
        <select name="ticket" className={field}>
          {content.prices.rows.map((p) => (
            <option key={p.name}>
              {p.name}, {p.price}
            </option>
          ))}
        </select>
      </label>
      <label className="text-[15px] font-bold">
        How many
        <input name="count" type="number" min={1} max={8} defaultValue={1} className={field} />
      </label>
      <button
        type="submit"
        disabled={state === "sending"}
        className="bg-accent text-accent-fg hover:bg-fg min-h-12 rounded-full px-6 font-bold transition-colors disabled:opacity-60"
      >
        {state === "sending" ? "Buying…" : content.action}
      </button>
      <p role="status" aria-live="polite" className="text-[15px] empty:hidden sm:col-span-3">
        {state === "done" ? message : ""}
      </p>
    </form>
  );
}
