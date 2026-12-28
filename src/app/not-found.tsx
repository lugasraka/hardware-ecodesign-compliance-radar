import Link from "next/link";
import { ArrowLeft, Radar } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <Link href="/" className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center border-[1.5px] border-indigo text-indigo">
          <Radar size={17} strokeWidth={1.9} />
        </span>
        <span className="text-body font-bold tracking-[-0.01em] text-ink">
          Ecodesign Radar
        </span>
      </Link>
      <p className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-indigo">
        404
      </p>
      <h1 className="mt-2 text-title font-extrabold tracking-[-0.03em] text-ink">
        This route is not in the program.
      </h1>
      <p className="mt-3 max-w-md text-lead leading-6 text-ink-soft">
        The page may have moved, or the product is not part of this demo portfolio.
        The portfolio view has every product and regulatory workstream.
      </p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/portfolio/"
          className="inline-flex items-center gap-1.5 rounded-[3px] bg-indigo px-4 py-2.5 text-body font-semibold text-paper transition-colors hover:bg-indigo-deep"
        >
          <ArrowLeft size={13} />
          Back to portfolio
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-[3px] border border-ink/30 px-4 py-2.5 text-body font-semibold text-ink transition-colors hover:border-ink hover:bg-surface"
        >
          Cover
        </Link>
      </div>
    </main>
  );
}
