"use client";

import { useRef } from "react";
import Crosshair from "../vendor/react-bits/Crosshair";

const S = 5; // px per mm
const CX = 200; // front view centre
const CY = 230;
const R = { flange: 26 * S, thread: 21 * S, bore: 18 * S, lip: 16 * S, pcd: 24 * S, hole: 1.1 * S };
const X0 = 500; // section view start
const FL = 4 * S; // flange thickness
const LEN = 14 * S; // overall length
const LIP = 1.2 * S;

const ink = "#1c2023";
const dim = "#8a5d12";

/** Mirror a y offset above the centre line to below it. */
const band = (r1: number, r2: number, x1: number, x2: number) =>
  [
    `M${x1},${CY - r2} H${x2} V${CY - r1} H${x1} Z`,
    `M${x1},${CY + r1} H${x2} V${CY + r2} H${x1} Z`,
  ].join(" ");

/**
 * An original drawing of a lens cell (front view and section), the kind of drawing the shop
 * quotes from. The React Bits Crosshair reads coordinates and locks onto each dimensioned
 * feature (`data-crosshair-target`). Decorative for screen readers: the figcaption says it.
 */
export function LensCellDrawing() {
  const host = useRef<HTMLDivElement>(null);
  const holes = [90, 210, 330].map((deg) => {
    const a = (deg * Math.PI) / 180;
    return { x: CX + R.pcd * Math.cos(a), y: CY - R.pcd * Math.sin(a) };
  });

  return (
    <figure className="bg-surface border-line rounded-card relative overflow-hidden border">
      <div ref={host} className="relative">
        <svg
          viewBox="0 0 800 470"
          className="block h-auto w-full"
          role="img"
          aria-labelledby="lens-cell-title"
        >
          <title id="lens-cell-title">
            Drawing of a lens cell: outer diameter 52 mm, M42 × 0.5 thread, bore 36 mm H7, length 14
            mm.
          </title>
          <defs>
            <pattern
              id="hatch"
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <line x1="0" y1="0" x2="0" y2="6" stroke={ink} strokeWidth="0.8" />
            </pattern>
            <marker
              id="arrow"
              viewBox="0 0 10 10"
              refX="10"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0,1.5 L10,5 L0,8.5 Z" fill={dim} />
            </marker>
          </defs>

          {/* centre lines */}
          <g stroke={ink} strokeWidth="0.7" strokeDasharray="14 3 2 3" opacity="0.7">
            <line x1={CX - R.flange - 24} x2={CX + R.flange + 24} y1={CY} y2={CY} />
            <line x1={CX} x2={CX} y1={CY - R.flange - 24} y2={CY + R.flange + 24} />
            <line x1={X0 - 24} x2={X0 + LEN + 24} y1={CY} y2={CY} />
            <circle cx={CX} cy={CY} r={R.pcd} fill="none" />
          </g>

          {/* front view */}
          <g fill="none" stroke={ink}>
            <circle data-crosshair-target cx={CX} cy={CY} r={R.flange} strokeWidth="1.8" />
            <circle cx={CX} cy={CY} r={R.thread} strokeWidth="0.9" strokeDasharray="5 3" />
            <circle data-crosshair-target cx={CX} cy={CY} r={R.bore} strokeWidth="1.8" />
            <circle cx={CX} cy={CY} r={R.lip} strokeWidth="1.2" />
            {holes.map((h) => (
              <circle
                key={h.x}
                data-crosshair-target
                cx={h.x}
                cy={h.y}
                r={R.hole + 2}
                strokeWidth="1.4"
              />
            ))}
          </g>

          {/* section A–A */}
          <g stroke={ink} strokeWidth="1.8" fill="url(#hatch)">
            <path data-crosshair-target d={band(R.bore, R.flange, X0, X0 + FL)} />
            <path d={band(R.bore, R.thread, X0 + FL, X0 + LEN)} />
            <path d={band(R.lip, R.bore, X0, X0 + LIP)} />
          </g>

          {/* dimensions */}
          <g
            stroke={dim}
            strokeWidth="1"
            fill="none"
            markerStart="url(#arrow)"
            markerEnd="url(#arrow)"
          >
            <line x1={X0 - 44} x2={X0 - 44} y1={CY - R.flange} y2={CY + R.flange} />
            <line x1={X0} x2={X0 + LEN} y1={CY + R.flange + 40} y2={CY + R.flange + 40} />
            <line x1={X0 + LEN + 40} x2={X0 + LEN + 40} y1={CY - R.bore} y2={CY + R.bore} />
          </g>
          <g stroke={dim} strokeWidth="0.6" opacity="0.8">
            <line x1={X0 - 52} x2={X0 - 4} y1={CY - R.flange} y2={CY - R.flange} />
            <line x1={X0 - 52} x2={X0 - 4} y1={CY + R.flange} y2={CY + R.flange} />
            <line x1={X0} x2={X0} y1={CY + R.flange + 4} y2={CY + R.flange + 48} />
            <line x1={X0 + LEN} x2={X0 + LEN} y1={CY + R.thread + 4} y2={CY + R.flange + 48} />
            <line x1={X0 + LEN + 4} x2={X0 + LEN + 48} y1={CY - R.bore} y2={CY - R.bore} />
            <line x1={X0 + LEN + 4} x2={X0 + LEN + 48} y1={CY + R.bore} y2={CY + R.bore} />
            <polyline
              fill="none"
              points={`${CX + R.thread * 0.7},${CY - R.thread * 0.7} ${CX + 140},${CY - 150} ${CX + 220},${CY - 150}`}
            />
            <polyline
              fill="none"
              points={`${holes[1]!.x - 6},${holes[1]!.y + 6} ${CX - 150},${CY + 170} ${CX - 184},${CY + 170}`}
            />
          </g>
          <g fill={dim} fontSize="15" fontWeight="600" className="t-fig">
            <text x={X0 - 52} y={CY} transform={`rotate(-90 ${X0 - 52} ${CY})`} textAnchor="middle">
              Ø52
            </text>
            <text x={X0 + LEN / 2} y={CY + R.flange + 34} textAnchor="middle">
              14 ±0.05
            </text>
            <text
              x={X0 + LEN + 56}
              y={CY}
              transform={`rotate(-90 ${X0 + LEN + 56} ${CY})`}
              textAnchor="middle"
            >
              Ø36 H7
            </text>
            <text x={CX + 146} y={CY - 158}>
              M42 × 0.5
            </text>
            <text x={CX - 184} y={CY + 162}>
              3 × M2 on Ø48
            </text>
          </g>
          <g fill={ink} fontSize="14" fontWeight="600">
            <text x={CX} y={36} textAnchor="middle">
              Front view
            </text>
            <text x={X0 + LEN / 2} y={36} textAnchor="middle">
              Section A–A
            </text>
          </g>

          {/* title block */}
          <g transform="translate(600 364)" fontSize="12" fill={ink}>
            <rect width="184" height="96" fill="none" stroke={ink} strokeWidth="1.2" />
            <line x1="0" x2="184" y1="32" y2="32" stroke={ink} strokeWidth="0.8" />
            <line x1="0" x2="184" y1="64" y2="64" stroke={ink} strokeWidth="0.8" />
            <line x1="92" x2="92" y1="32" y2="96" stroke={ink} strokeWidth="0.8" />
            <text x="10" y="21" fontWeight="650" fontSize="14">
              Lens cell LC-40
            </text>
            <text x="10" y="53">
              6082-T6
            </text>
            <text x="102" y="53">
              Anodise black
            </text>
            <text x="10" y="85">
              Scale 1:1
            </text>
            <text x="102" y="85">
              Sheet 1 of 1
            </text>
          </g>
        </svg>
        <Crosshair
          containerRef={host}
          color="#1d3a9e"
          thickness={1}
          opacity={0.75}
          lineStyle="dashed"
          targetSelector="[data-crosshair-target]"
          targetEffect="lock"
          clickPulse={false}
          hideCursor
        />
      </div>
    </figure>
  );
}
