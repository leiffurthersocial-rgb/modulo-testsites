"use client";

import { useState } from "react";
import { mockSubmit } from "@modulo/core";
import { content, glassColours, type GlassId } from "../content/site";
import { setChoice, useChoice } from "../lib/glass-choice";

const field =
  "bg-bg border-line focus:border-accent mt-1.5 block w-full rounded-[4px] border px-3 py-2.5 text-[16px] outline-none";

/** Sample order. mockSubmit only: nothing is sent anywhere. Colour and finish follow the hero. */
export function SampleForm() {
  const f = content.samples.fields;
  const { colour, finish } = useChoice();
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const ok = await mockSubmit(Object.fromEntries(new FormData(e.currentTarget)))
      .then(() => true)
      .catch(() => false);
    setState(ok ? "done" : "error");
  }

  if (state === "done") {
    return (
      <p role="status" className="text-[1.1rem]">
        {f.done}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="text-[14px]">
        {f.colour}
        <select
          name="colour"
          value={colour}
          onChange={(e) => setChoice({ colour: e.target.value as GlassId })}
          className={field}
        >
          {glassColours.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>
      <label className="text-[14px]">
        {f.finish}
        <select
          name="finish"
          value={finish}
          onChange={(e) => setChoice({ finish: e.target.value as "polished" | "sandblasted" })}
          className={field}
        >
          {content.hero.finishes.map((x) => (
            <option key={x.id} value={x.id}>
              {x.label}
            </option>
          ))}
        </select>
      </label>
      <label className="text-[14px]">
        {f.name}
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="text-[14px]">
        {f.email}
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className="text-[14px] sm:col-span-2">
        {f.address}
        <textarea
          name="address"
          required
          rows={3}
          autoComplete="street-address"
          className={field}
        />
      </label>
      <label className="text-[14px]">
        {f.count}
        <select name="count" defaultValue="1" className={field}>
          {[1, 2, 3].map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>
      <div className="flex items-end">
        <button
          type="submit"
          disabled={state === "sending"}
          className="bg-accent text-accent-fg hover:bg-fg min-h-12 w-full rounded-[4px] px-5 text-[15px] font-semibold transition-colors disabled:opacity-60"
        >
          {state === "sending" ? f.sending : f.submit}
        </button>
      </div>
      {state === "error" && (
        <p role="alert" className="text-hot sm:col-span-2">
          {f.error}
        </p>
      )}
    </form>
  );
}
