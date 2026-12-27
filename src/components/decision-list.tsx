"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useDecisionOutcomes } from "@/components/decision-outcomes-provider";
import { StartTourButton } from "@/components/start-tour-button";
import { getChosenOptionLabel, isDecisionPending } from "@/domain/decision-outcomes";
import type { Decision, DecisionOutcome, ProductSummary } from "@/domain/types";
import { formatDate } from "@/lib/date";
import { formatUsd } from "@/lib/utils";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function dateParts(isoDate: string): { day: string; year: string } {
  const [year, month, day] = isoDate.split("-");
  const monthIndex = Number(month) - 1;
  return {
    day: `${Number(day)} ${MONTHS[monthIndex] ?? month}`,
    year,
  };
}

export function DecisionList({
  decisions,
  summaries,
  limit = 4,
  highlightId,
}: {
  decisions: Decision[];
  summaries: ProductSummary[];
  limit?: number;
  highlightId?: string;
}) {
  const { outcomes } = useDecisionOutcomes();
  const summaryByProduct = new Map(
    summaries.map((summary) => [summary.product.id, summary]),
  );
  const pending = decisions
    .filter((decision) => isDecisionPending(decision, outcomes[decision.id]))
    .sort((a, b) => a.decisionDate.localeCompare(b.decisionDate))
    .slice(0, limit);

  if (pending.length === 0) {
    return (
      <p className="px-4 py-4 text-secondary leading-5 text-muted">
        No open executive decisions in this view.
      </p>
    );
  }

  return (
    <div className="divide-y divide-rule">
      {pending.map((decision) => {
        const summary = summaryByProduct.get(decision.productId);
        const highlighted = decision.id === highlightId;
        const parts = dateParts(decision.decisionDate);
        return (
          <Link
            key={decision.id}
            href={`/brief/${decision.productId}/`}
            className={cnRow(highlighted)}
          >
            <div className="w-[56px] shrink-0 font-mono text-[12px] uppercase leading-[1.3] tracking-[0.02em] text-indigo">
              <span className="block font-semibold">{parts.day}</span>
              <span className="block text-muted">{parts.year}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold leading-[1.3] text-ink transition-colors group-hover:text-indigo">
                {decision.title}
                {highlighted ? (
                  <span className="ml-1.5 inline-block border border-amber-300 bg-gold/20 px-1 py-px align-[1px] font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink">
                    Start here
                  </span>
                ) : null}
              </p>
              <p className="mt-0.5 text-[11px] leading-4 text-muted">
                {summary?.product.shortName ?? decision.productId} · {decision.owner}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p className="font-mono text-[12px] font-semibold text-ink tabular">
                {summary ? formatUsd(summary.exposureUsd.base) : "—"}
              </p>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.04em] text-muted">
                exposure
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

function cnRow(highlighted: boolean): string {
  return [
    "group flex items-start gap-2.5 px-3 py-2 transition-colors",
    highlighted
      ? "border-l-[4px] border-l-gold bg-surface pl-2 outline outline-1 -outline-offset-1 outline-ink"
      : "border-l-[4px] border-l-transparent hover:bg-surface",
  ].join(" ");
}

export function DecisionLog({
  decisions,
  summaries,
  limit = 6,
}: {
  decisions: Decision[];
  summaries: ProductSummary[];
  limit?: number;
}) {
  const { outcomes } = useDecisionOutcomes();
  const summaryByProduct = new Map(
    summaries.map((summary) => [summary.product.id, summary]),
  );
  const recorded = decisions
    .map((decision) => ({ decision, outcome: outcomes[decision.id] }))
    .filter(
      (entry): entry is { decision: Decision; outcome: DecisionOutcome } =>
        Boolean(entry.outcome),
    )
    .sort((a, b) => b.outcome.decidedAt.localeCompare(a.outcome.decidedAt))
    .slice(0, limit);

  if (recorded.length === 0) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 px-1 py-1">
        <p className="text-secondary leading-5 text-muted">
          No decisions recorded yet in this browser. Open a brief to record one.
        </p>
        <StartTourButton compact step={6} label="Tour decision capture" />
      </div>
    );
  }

  return (
    <div className="divide-y divide-rule">
      {recorded.map(({ decision, outcome }) => {
        const summary = summaryByProduct.get(decision.productId);
        return (
          <div
            key={decision.id}
            className="flex items-start gap-3 px-1 py-2.5 first:pt-0 last:pb-0"
          >
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[2px] border border-emerald-200 bg-emerald-50 text-emerald-700">
              <CheckCircle2 size={14} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="flex flex-wrap items-center gap-1.5 text-[13px] font-semibold leading-snug text-ink">
                {decision.title}
                <span className="rounded-[2px] border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-emerald-800">
                  Recorded
                </span>
              </p>
              <p className="mt-0.5 text-[11px] leading-4 text-muted">
                {summary?.product.shortName ?? decision.productId} ·{" "}
                {getChosenOptionLabel(decision, outcome)} · {outcome.decidedBy} ·{" "}
                {formatDate(outcome.decidedAt)}
              </p>
            </div>
            <Link
              href={`/brief/${decision.productId}/`}
              className="shrink-0 text-secondary font-semibold text-indigo hover:text-indigo-deep"
            >
              Brief
            </Link>
          </div>
        );
      })}
    </div>
  );
}
