"use client";

import dynamic from "next/dynamic";

/** Server render and loading state: the same figure as plain type. The canvas covers it once loaded. */
function StaticFigure({ figure }: { figure: string }) {
  return (
    <p
      aria-hidden
      className="flex h-full items-center justify-center text-[clamp(3.5rem,15vw,12rem)] leading-none font-[650] tracking-[-0.04em] whitespace-nowrap [font-stretch:80%]"
    >
      {figure}
    </p>
  );
}

type Props = { figure: string; fontFamily: string };

/**
 * The page's one bold moment: the shop's tolerance drawn as a dimensioned figure (React Bits
 * TechText, element #4). Reduced motion: TechText skips its intro and idle sweep.
 * Colors are the site's graphite and brass tokens (canvas can't read CSS variables).
 */
export function ToleranceFigure({ figure, fontFamily }: Props) {
  return (
    <div className="relative h-[clamp(13rem,34vw,26rem)] w-full">
      <div className="absolute inset-0">
        <StaticFigure figure={figure} />
      </div>
      <div className="absolute inset-0">
        <TechTextLazy figure={figure} fontFamily={fontFamily} />
      </div>
    </div>
  );
}

const TechTextLazy = dynamic(
  async () => {
    const { default: TechText } = await import("../vendor/react-bits/TechText");
    return function Loaded({ figure, fontFamily }: Props) {
      return (
        <TechText
          text={figure}
          fontFamily={fontFamily}
          fontWeight={650}
          fontSize={220}
          letterSpacing={-0.04}
          color="#1c2023"
          accentColor="#8a5d12"
          intro="metrics"
          introDuration={1.8}
          reveal="area"
          reach={220}
          specks={10}
          guides
          clickKick={false}
          className="bg-bg"
        />
      );
    };
  },
  { ssr: false, loading: () => null },
);
