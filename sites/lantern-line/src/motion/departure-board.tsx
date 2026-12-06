"use client";

import SplitFlapText from "../vendor/react-bits/SplitFlapText";
import { content } from "../content/site";

const flap = {
  tileColor: "#1f201d",
  textColor: "#f3ead2",
  fontSize: "clamp(10px, 2.6vw, 34px)",
  gap: 2,
  tileRadius: 3,
  charset: "alphanumeric",
  flipsPerChar: 6,
  stagger: 0.045,
  intro: true,
} as const;

/**
 * The hero: tonight's departures on a split-flap board (React Bits SplitFlapText). Each cell
 * clacks into place once on load; the first train's status alternates between two messages.
 * Reduced motion: the vendored component skips the flip animation. Screen readers get the
 * component's own visually hidden text in each cell, inside a real table.
 */
export function DepartureBoard() {
  const b = content.board;
  return (
    <figure className="bg-board rounded-[10px] p-[clamp(0.75rem,2vw,1.75rem)] shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)]">
      <figcaption className="text-board-text/70 mb-4 flex items-center justify-between gap-4 text-[13px]">
        <span className="text-board-text text-[15px] font-semibold">{b.title}</span>
      </figcaption>
      <div className="overflow-x-auto">
        <table className="w-full border-separate border-spacing-y-[clamp(6px,1vw,12px)]">
          <thead>
            <tr className="text-board-text/60 text-left text-[12px] font-normal">
              {b.columns.map((c, i) => (
                <th
                  key={c}
                  scope="col"
                  className={`pb-1 font-normal ${i === 2 ? "max-sm:hidden" : ""}`}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.rows.map((row, i) => (
              <tr key={row.time}>
                <td className="pr-[max(4px,1.5vw)]">
                  <SplitFlapText
                    {...flap}
                    text={row.time}
                    padTo={5}
                    charset="numeric"
                    loop={false}
                  />
                </td>
                <td className="pr-[max(4px,1.5vw)]">
                  <SplitFlapText {...flap} text={row.to} padTo={11} loop={false} />
                </td>
                <td className="pr-[max(4px,1.5vw)] max-sm:hidden">
                  <SplitFlapText
                    {...flap}
                    text={row.platform}
                    padTo={2}
                    charset="numeric"
                    align="right"
                    loop={false}
                  />
                </td>
                <td>
                  <SplitFlapText
                    {...flap}
                    words={[...row.status]}
                    padTo={8}
                    loop={row.status.length > 1}
                    cycleDelay={3200}
                    textColor={i === 0 ? "#f2b134" : flap.textColor}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-board-text/60 mt-3 text-[13px]">{b.note}</p>
    </figure>
  );
}
