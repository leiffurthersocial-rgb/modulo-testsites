"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import pool from "../../assets/pool-floor.svg";

const RippleDistortion = dynamic(() => import("../vendor/react-bits/RippleDistortion"), {
  ssr: false,
});

/**
 * The hero: the pool floor seen through water. The floor is an original SVG (tiles, lane lines,
 * depth marks); React Bits RippleDistortion bends it under the pointer. The same SVG is the server
 * render and the fallback; the canvas fades in over it. Reduced motion: the vendored component
 * keeps the water still.
 */
export function PoolSurface() {
  return (
    <div className="relative h-full w-full">
      <Image src={pool} alt="" fill priority className="object-cover" unoptimized />
      <div className="absolute inset-0">
        <RippleDistortion
          src={pool.src}
          brushSize={170}
          strength={0.28}
          swirl={0.6}
          rings={5}
          spread={6}
          fade={2.4}
          dispersion={0.25}
          glint={0.6}
          tint="#0b5f99"
          tintAmount={0.08}
          grayscale={false}
          highlightColor="#ffffff"
          quality="high"
        />
      </div>
    </div>
  );
}
