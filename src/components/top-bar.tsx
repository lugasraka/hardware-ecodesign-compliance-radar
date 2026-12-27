import Link from "next/link";
import { FileText } from "lucide-react";
import { StartTourButton } from "@/components/start-tour-button";

export function TopBar() {
  return (
    <div className="no-print sticky top-0 z-20 hidden h-[52px] items-center justify-between border-b-[1.5px] border-ink bg-paper/95 px-6 backdrop-blur lg:flex">
      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-600">
        <span className="font-sans text-body font-semibold normal-case tracking-normal text-ink">
          Ecodesign compliance workbench
        </span>
        <span className="text-muted">/</span>
        <span>Demo as of 20 Nov 2026</span>
        <span className="border border-amber-300 bg-amber-50 px-1.5 py-0.5 text-[11px] font-medium tracking-[0.1em] text-amber-800">
          Illustrative data
        </span>
      </div>
      <div className="flex items-center gap-2">
        <StartTourButton />
        <Link
          href="/methodology/#sources"
          className="rounded-[3px] px-2.5 py-1.5 text-body font-medium text-ink-soft hover:bg-surface"
        >
          Sources
        </Link>
        <Link
          href="/brief/phone-orbit-2028/"
          className="inline-flex items-center gap-1.5 rounded-[3px] bg-indigo px-3.5 py-2 text-body font-semibold text-paper transition-colors hover:bg-indigo-deep"
        >
          <FileText size={13} />
          Generate brief
          <span aria-hidden className="text-gold">
            →
          </span>
        </Link>
      </div>
    </div>
  );
}
