"use client";

import { useState, type FormEvent } from "react";
import { mockSubmit } from "@modulo/core";
import { content } from "../content/site";

const field =
  "mt-1.5 h-11 w-full rounded-[10px] border border-line bg-surface-2 px-3.5 text-[15px] text-fg placeholder:text-faint transition-colors focus:border-accent/60";

/** Quote request. Uses mockSubmit: nothing is sent anywhere. */
export function QuoteForm() {
  const f = content.pricing.form;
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
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <label className="text-muted text-[13px]">
        {f.fields.name}
        <input name="name" required autoComplete="off" className={field} />
      </label>
      <label className="text-muted text-[13px]">
        {f.fields.email}
        <input name="email" type="email" required autoComplete="off" className={field} />
      </label>
      <label className="text-muted text-[13px]">
        {f.fields.postcode}
        <input name="postcode" required autoComplete="off" className={field} />
      </label>
      <label className="text-muted text-[13px]">
        {f.fields.roof}
        <select name="roof" defaultValue={f.roofs[0]} className={field}>
          {f.roofs.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </label>
      <div className="flex flex-col items-start gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={state === "sending"}
          className="btn-light ease-site inline-flex h-11 items-center rounded-[10px] px-5 text-[15px] font-medium transition-transform duration-300 hover:-translate-y-px disabled:opacity-60"
        >
          {state === "sending" ? "Sending…" : f.submit}
        </button>
        <p role="status" aria-live="polite" className="text-muted text-[13px]">
          {state === "done" ? message : ""}
        </p>
      </div>
    </form>
  );
}
