import dynamic from "next/dynamic";

const Terminal = dynamic(() => import("../motion/terminal"));

export function TerminalWindow({ lines }: { lines: readonly string[] }) {
  return (
    <div className="rounded-card border-line bg-fg overflow-hidden border shadow-[6px_6px_0_0_var(--site-accent)]">
      <div className="border-bg/15 flex items-center gap-1.5 border-b px-3 py-2">
        {[0, 1, 2].map((i) => (
          <span key={i} aria-hidden className="bg-bg/25 size-2.5 rounded-full" />
        ))}
        <span className="text-bg/60 ml-2 text-[11px]">~/shop — loop</span>
      </div>
      <div className="min-h-[13.5rem] overflow-x-auto p-4 text-[12px] leading-relaxed whitespace-pre sm:text-[13px]">
        <Terminal lines={lines} />
      </div>
    </div>
  );
}
