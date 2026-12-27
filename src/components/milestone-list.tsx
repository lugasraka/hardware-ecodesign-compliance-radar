import Link from "next/link";
import type { Instrument, RegulatoryMilestone } from "@/domain/types";
import { formatDate } from "@/lib/date";
import { cn } from "@/lib/utils";

const STAGE_STYLES: Record<RegulatoryMilestone["stage"], string> = {
  proposal: "border-violet-200 bg-violet-50 text-violet-800",
  consultation: "border-violet-200 bg-violet-50 text-violet-800",
  committee: "border-blue-200 bg-blue-50 text-blue-800",
  adopted: "border-blue-200 bg-blue-50 text-blue-800",
  scrutiny: "border-amber-200 bg-amber-50 text-amber-800",
  published: "border-emerald-200 bg-emerald-50 text-emerald-800",
  application: "border-red-200 bg-red-50 text-red-800",
  standard: "border-blue-200 bg-blue-50 text-blue-800",
};

function dateLines(isoDate: string): { dayMonth: string; year: string } {
  const parts = formatDate(isoDate).split(" ");
  return { dayMonth: parts.slice(0, 2).join(" "), year: parts[2] ?? "" };
}

export function MilestoneList({
  milestones,
  instruments,
  limit = 4,
  asOf = "2026-11-20",
}: {
  milestones: RegulatoryMilestone[];
  instruments: Instrument[];
  limit?: number;
  asOf?: string;
}) {
  const instrumentById = new Map(instruments.map((instrument) => [instrument.id, instrument]));
  const upcoming = milestones
    .filter((milestone) => milestone.date >= asOf)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, limit);

  return (
    <div className="divide-y divide-rule">
      {upcoming.map((milestone) => {
        const date = dateLines(milestone.date);
        return (
          <div
            key={milestone.id}
            className="flex items-start gap-3 py-2.5 first:pt-0 last:pb-0"
          >
            <div className="w-[64px] shrink-0 pt-0.5 font-mono text-[12px] font-semibold uppercase leading-[1.35] tracking-[0.02em] text-indigo tabular">
              <span className="block">{date.dayMonth}</span>
              <span className="block text-muted">{date.year}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold leading-snug text-ink">
                {milestone.title}
              </p>
              <p className="mt-1 text-[11px] leading-4 text-muted">
                <span
                  className={cn(
                    "mr-1.5 inline-flex rounded-[2px] border px-1 py-px align-[1px] font-mono text-[11px] font-medium uppercase tracking-[0.04em]",
                    STAGE_STYLES[milestone.stage],
                  )}
                >
                  {milestone.stage}
                </span>
                {instrumentById.get(milestone.instrumentId)?.shortId ??
                  milestone.instrumentId}{" "}
                · {milestone.impact}
              </p>
            </div>
            <Link
              href="/pipeline/"
              className="mt-0.5 shrink-0 text-secondary font-semibold text-indigo hover:text-indigo-deep"
            >
              Watch
            </Link>
          </div>
        );
      })}
    </div>
  );
}
