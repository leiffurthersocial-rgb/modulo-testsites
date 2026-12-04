import Link from "next/link";

export function SiteIndexHeader() {
  return (
    <header className="border-rule bg-paper/90 sticky top-0 z-40 border-b backdrop-blur-sm">
      <div className="mx-auto grid max-w-[1600px] grid-cols-2 items-center px-5 py-3 font-mono text-[11px] tracking-wide uppercase sm:grid-cols-4 sm:px-8">
        <Link href="/" className="font-sans text-[13px] font-medium tracking-tight normal-case">
          Modulo<span className="text-ink-3">:</span> Testsites
        </Link>
        <p className="text-ink-3 hidden sm:block">Index of fictional companies</p>
        <p className="text-ink-3 hidden sm:block">Built one brief at a time</p>
        <nav aria-label="Main" className="text-right">
          <Link href="/#index" className="text-ink-2 hover:text-ink">
            Index
          </Link>
        </nav>
      </div>
    </header>
  );
}
