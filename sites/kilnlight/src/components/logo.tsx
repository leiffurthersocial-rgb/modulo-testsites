/** Kilnlight mark: a faceted ember diamond (original). */
export function Logo({ className = "size-5" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className}>
      <defs>
        <linearGradient id="kl-logo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8c27a" />
          <stop offset="0.55" stopColor="#f0743e" />
          <stop offset="1" stopColor="#d9412f" />
        </linearGradient>
      </defs>
      <path d="M12 1.5 22.5 12 12 22.5 1.5 12Z" fill="url(#kl-logo)" />
      <path d="M12 1.5 22.5 12H12Z" fill="#fff" opacity="0.22" />
    </svg>
  );
}
