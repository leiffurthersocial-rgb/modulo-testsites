"use client";

import dynamic from "next/dynamic";

/**
 * Hero light: Grainient (React Bits, element #3) in the site's ember colours, over the CSS aurora,
 * which stays underneath as the server render and the no-WebGL fallback. Grainient handles reduced
 * motion itself (frozen gradient, no intro, no stirring).
 */
const Grainient = dynamic(() => import("../vendor/react-bits/Grainient"), { ssr: false });

export function HeroLight() {
  return (
    <div aria-hidden className="absolute inset-0 -z-10">
      <Grainient
        colors={["#0a0a0c", "#0a0a0c", "#4a1410", "#b8322a", "#d4673a"]}
        type="radial"
        bands={1}
        speed={0.45}
        flow={0.7}
        softness={1}
        silk={0.4}
        grainAmount={0.07}
        contrast={1.05}
        saturation={0.95}
        stir={0.6}
        clickSwirl={false}
        className="opacity-80"
      />
    </div>
  );
}
