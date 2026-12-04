import type { SiteStatus } from "@modulo/core/manifest";

const LABEL: Record<SiteStatus, string> = { draft: "Draft", wip: "In progress", live: "Live" };

export function StatusBadge({ status }: { status: SiteStatus }) {
  return (
    <span
      data-status={status}
      className="text-ink-2 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wider uppercase"
    >
      <span
        aria-hidden
        className={
          status === "live"
            ? "bg-ink size-1.5 rounded-full"
            : status === "wip"
              ? "border-ink size-1.5 rounded-full border bg-[linear-gradient(90deg,var(--hub-ink)_50%,transparent_50%)]"
              : "border-ink-3 size-1.5 rounded-full border"
        }
      />
      {LABEL[status]}
    </span>
  );
}
