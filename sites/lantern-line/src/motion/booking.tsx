"use client";

import dynamic from "next/dynamic";
import { useState, type FormEvent } from "react";
import { mockSubmit } from "@modulo/core";
import { content } from "../content/site";

const TearTicket = dynamic(() => import("../vendor/react-bits/TearTicket"), { ssr: false });

type Trip = { route: string; date: string; cabin: string; travellers: string; ref: string };

const field =
  "mt-1.5 block min-h-12 w-full rounded-card border border-line bg-bg px-3 text-[16px] text-fg focus:border-accent";

const today = () => new Date().toISOString().slice(0, 10);

/** Booking form (mockSubmit: nothing is sent). The confirmation is a React Bits TearTicket. */
export function Booking() {
  const b = content.book;
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [trip, setTrip] = useState<Trip | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setState("sending");
    await mockSubmit(data);
    const route = content.routes.list.find((r) => r.to === data.get("route"))!;
    setTrip({
      route: `${route.depart} Hamburg → ${route.to}, arrives ${route.arrive}`,
      date: new Date(String(data.get("date"))).toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
      }),
      cabin: String(data.get("cabin")),
      travellers: String(data.get("travellers")),
      ref: `LL-${Math.floor(100000 + Math.random() * 899999)}`,
    });
    setState("done");
  }

  if (state === "done" && trip) {
    return (
      <div aria-live="polite">
        <p className="text-[17px] font-semibold">Booked. Here is your ticket.</p>
        <p className="text-muted mt-1 text-[15px]">{b.ticketHint}</p>
        <div className="mt-6 max-w-[520px]">
          <TearTicket
            width={520}
            height={240}
            stubSize={150}
            background="#ece6d6"
            color="#10291f"
            stubBackground="#f2b134"
            borderColor="#c9c1ab"
            holes={10}
            rotate={-2}
            ariaLabel="Tear off the ticket stub"
            stub={
              <div className="text-bg flex h-full flex-col justify-between p-4">
                <span className="t-display text-[22px]">Lantern Line</span>
                <span className="text-[13px]">
                  Ref
                  <br />
                  <strong className="text-[16px]">{trip.ref}</strong>
                </span>
              </div>
            }
          >
            <div className="text-bg flex h-full flex-col justify-between p-5">
              <div>
                <p className="text-[13px]">{trip.date}</p>
                <p className="t-display mt-1 text-[30px]">{trip.route.split(",")[0]}</p>
                <p className="text-[14px]">{trip.route.split(", ")[1]}</p>
              </div>
              <p className="text-[14px]">
                {trip.cabin}, {trip.travellers}{" "}
                {trip.travellers === "1" ? "traveller" : "travellers"}
              </p>
            </div>
          </TearTicket>
        </div>
        <button
          type="button"
          onClick={() => {
            setState("idle");
            setTrip(null);
          }}
          className="text-accent mt-8 text-[15px] underline underline-offset-4"
        >
          {b.again}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="text-[15px] font-semibold">
        {b.fields.route}
        <select name="route" className={field} defaultValue={content.routes.list[0]!.to}>
          {content.routes.list.map((r) => (
            <option key={r.to} value={r.to}>
              {r.depart} to {r.to}
            </option>
          ))}
        </select>
      </label>
      <label className="text-[15px] font-semibold">
        {b.fields.date}
        <input
          name="date"
          type="date"
          required
          min={today()}
          defaultValue={today()}
          className={field}
          suppressHydrationWarning
        />
      </label>
      <label className="text-[15px] font-semibold">
        {b.fields.cabin}
        <select name="cabin" className={field} defaultValue={content.cabins.items[1]!.name}>
          {content.cabins.items.map((c) => (
            <option key={c.name} value={c.name}>
              {c.name}, from {c.price}
            </option>
          ))}
        </select>
      </label>
      <label className="text-[15px] font-semibold">
        {b.fields.travellers}
        <select name="travellers" className={field} defaultValue="2">
          {["1", "2", "3", "4"].map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={state === "sending"}
          className="bg-accent text-accent-fg rounded-card min-h-12 px-6 text-[16px] font-bold transition-[filter] hover:brightness-110 disabled:opacity-60"
        >
          {state === "sending" ? b.sending : b.submit}
        </button>
      </div>
    </form>
  );
}
