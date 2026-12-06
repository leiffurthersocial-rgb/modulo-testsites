"use client";

import { useId, useState } from "react";
import Counter from "../vendor/react-bits/Counter";
import { content } from "../content/site";

/**
 * A rough price for the lens cell on the drawing: setup spread over the batch plus machining
 * time by material, cheaper per part as the batch grows. Digits roll on the React Bits Counter.
 */
export function PriceEstimator() {
  const e = content.estimator;
  const [material, setMaterial] = useState(0);
  const [qty, setQty] = useState(25);
  const qtyId = useId();
  const m = e.materials[material]!;
  const run = m.perPart * (1 - 0.16 * Math.log10(qty));
  const each = Math.round((run + e.setup / qty) * 100) / 100;
  const total = Math.round(each * qty);

  return (
    <div className="bg-surface border-line rounded-card border p-[clamp(1.25rem,3vw,2rem)]">
      <fieldset>
        <legend className="text-[15px] font-medium">{e.materialLabel}</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {e.materials.map((option, i) => (
            <label
              key={option.name}
              className="has-[:checked]:bg-fg has-[:checked]:text-bg border-line hover:border-fg rounded-card has-[:focus-visible]:outline-accent cursor-pointer border px-3 py-2 text-[15px] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2"
            >
              <input
                type="radio"
                name="estimator-material"
                className="sr-only"
                checked={material === i}
                onChange={() => setMaterial(i)}
              />
              {option.name}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6">
        <div className="flex items-baseline justify-between">
          <label htmlFor={qtyId} className="text-[15px] font-medium">
            {e.quantityLabel}
          </label>
          <span className="t-fig text-lg font-semibold">{qty}</span>
        </div>
        <input
          id={qtyId}
          type="range"
          min={1}
          max={200}
          value={qty}
          onChange={(ev) => setQty(Number(ev.target.value))}
          className="accent-accent mt-2 w-full"
        />
      </div>

      <dl className="border-line mt-6 grid grid-cols-2 gap-4 border-t pt-5">
        <div>
          <dt className="text-muted text-[15px]">{e.eachLabel}</dt>
          <dd className="relative mt-1 overflow-hidden">
            <Counter value={each} decimals={2} prefix="€" fontSize={40} fontWeight={650} tabular />
          </dd>
        </div>
        <div>
          <dt className="text-muted text-[15px]">{e.totalLabel}</dt>
          <dd className="relative mt-1 overflow-hidden">
            <Counter
              value={total}
              prefix="€"
              format={{ useGrouping: true }}
              locale="en-GB"
              fontSize={40}
              fontWeight={650}
              tabular
            />
          </dd>
        </div>
      </dl>
      <p className="text-muted mt-4 text-sm">{e.note}</p>
    </div>
  );
}
