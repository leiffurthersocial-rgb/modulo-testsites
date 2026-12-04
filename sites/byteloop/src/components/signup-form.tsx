"use client";

import { useState, type FormEvent } from "react";
import { mockSubmit } from "@modulo/core";

type Copy = { title: string; label: string; placeholder: string; button: string };

/** Mock form: mockSubmit never sends data anywhere. */
export function SignupForm({ copy }: { copy: Copy }) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const res = await mockSubmit(new FormData(e.currentTarget));
    setMessage(res.message);
    setState("done");
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3">
      <h2 className="font-display text-2xl font-bold">{copy.title}</h2>
      <label htmlFor="bl-email" className="text-muted text-[12px]">
        {copy.label}
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="bl-email"
          name="email"
          type="email"
          required
          autoComplete="off"
          placeholder={copy.placeholder}
          className="rounded-card border-line bg-surface placeholder:text-muted min-w-0 flex-1 border px-3 py-2.5 text-[13px]"
        />
        <button
          type="submit"
          disabled={state === "sending"}
          className="rounded-card border-line bg-lime hover:bg-fg hover:text-bg border px-4 py-2.5 text-[13px] font-medium transition-colors duration-150 disabled:opacity-60"
        >
          {state === "sending" ? "Sending…" : copy.button}
        </button>
      </div>
      <p role="status" aria-live="polite" className="text-muted min-h-5 text-[12px]">
        {state === "done" ? message : ""}
      </p>
    </form>
  );
}
