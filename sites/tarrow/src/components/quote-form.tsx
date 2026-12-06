"use client";

import { useState, type FormEvent } from "react";
import { mockSubmit } from "@modulo/core";
import { content } from "../content/site";
import { buttonClass } from "./button";

const label = "text-[15px] font-medium";
const field =
  "mt-1.5 block min-h-11 w-full rounded-card border border-line bg-bg px-3 text-[16px] text-fg transition-colors focus:border-accent";

/** Drawing upload for a quote. Uses mockSubmit: nothing is sent or stored. */
export function QuoteForm() {
  const q = content.quote;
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
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className={label}>
        {q.fields.name}
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className={label}>
        {q.fields.email}
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className={label}>
        {q.fields.quantity}
        <input
          name="quantity"
          type="number"
          min={1}
          max={500}
          defaultValue={10}
          required
          className={`${field} t-fig`}
        />
      </label>
      <label className={label}>
        {q.fields.material}
        <select name="material" defaultValue={q.materials[0]} className={field}>
          {q.materials.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
      </label>
      <label className={`${label} sm:col-span-2`}>
        {q.fields.file}
        <input
          name="drawing"
          type="file"
          accept=".step,.stp,.pdf,.dxf"
          className={`${field} file:bg-surface file:border-line file:text-fg py-2 file:mr-3 file:rounded-[2px] file:border file:px-3 file:py-1 file:text-sm`}
        />
      </label>
      <label className={`${label} sm:col-span-2`}>
        {q.fields.notes}
        <textarea name="notes" rows={3} className={`${field} py-2`} />
      </label>
      <div className="flex flex-col items-start gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={state === "sending"}
          className={`${buttonClass()} disabled:opacity-60`}
        >
          {state === "sending" ? q.sending : q.submit}
        </button>
        <p role="status" aria-live="polite" className="text-muted text-[15px]">
          {state === "done" ? message : ""}
        </p>
      </div>
    </form>
  );
}
