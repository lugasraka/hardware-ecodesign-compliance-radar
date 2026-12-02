"use client";

import Link from "next/link";
import { ArrowRight, CalendarClock, CheckCircle2 } from "lucide-react";
import { useDecisionOutcomes } from "@/components/decision-outcomes-provider";
import { StartTourButton } from "@/components/start-tour-button";
import { getChosenOptionLabel, isDecisionPending } from "@/domain/decision-outcomes";
import type { Decision, DecisionOutcome, ProductSummary } from "@/domain/types";
import { formatDate } from "@/lib/date";
import { formatUsd } from "@/lib/utils";

export function DecisionList({
  decisions,
  summaries,
  limit = 4,
}: {
  decisions: Decision[];
  summaries: ProductSummary[];
  limit?: number;
}) {
  const { outcomes } = useDecisionOutcomes();
  const summaryByProduct = new Map(
    summaries.map((summary) => [summary.product.id, summary]),
  );
  const pending = decisions
    .filter((decision) => isDecisionPending(decision, outcomes[decision.id]))
    .sort((a, b) => a.decisionDate.localeCompare(b.decisionDate))
    .slice(0, limit);

  return (
    <div className="divide-y divide-zinc-100">
      {pending.map((decision) => {
        const summary = summaryByProduct.get(decision.productId);
        return (
          <Link
            key={decision.id}
            href={`/brief/${decision.productId}/`}
            className="group flex items-start gap-3 px-1 py-3 first:pt-0 last:pb-0"
          >
            <div className="mt-0.5 flex h-8 w-8 shrink-0 flex-col items-center justify-center rounded-md border border-zinc-200 bg-zinc-50">
              <CalendarClock size={14} className="text-zinc-500" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-body font-medium leading-5 text-zinc-900 group-hover:text-blue-700">
                {decision.title}
              </p>
              <p className="mt-0.5 text-secondary text-zinc-500">
                {summary?.product.shortName ?? decision.productId} ·{" "}
                {decision.owner} · needed by {formatDate(decision.decisionDate)}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p className="font-mono text-body font-medium text-zinc-800 tabular">
                {summary ? formatUsd(summary.exposureUsd.base) : "—"}
              </p>
              <p className="mt-0.5 text-caption uppercase tracking-wide text-zinc-500">
                exposure
              </p>
            </div>
            <ArrowRight
              size={14}
              className="mt-2 shrink-0 text-zinc-500 group-hover:text-blue-600"
            />
          </Link>
        );
      })}
    </div>
  );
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
      <div className="flex flex-wrap items-center justify-between gap-3 px-1 py-2">
        <p className="text-secondary leading-5 text-zinc-500">
          No decisions recorded yet in this browser. Open a brief to record one.
        </p>
        <StartTourButton compact step={6} label="Tour decision capture" />
      </div>
    );
  }

  return (
    <div className="divide-y divide-zinc-100">
      {recorded.map(({ decision, outcome }) => {
        const summary = summaryByProduct.get(decision.productId);
        return (
          <div key={decision.id} className="flex items-start gap-3 px-1 py-3 first:pt-0 last:pb-0">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-emerald-200 bg-emerald-50 text-emerald-700">
              <CheckCircle2 size={14} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="flex flex-wrap items-center gap-1.5 text-body font-medium leading-5 text-zinc-900">
                {decision.title}
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-eyebrow font-semibold uppercase tracking-wide text-emerald-700">
                  Recorded
                </span>
              </p>
              <p className="mt-0.5 text-secondary text-zinc-500">
                {summary?.product.shortName ?? decision.productId} ·{" "}
                {getChosenOptionLabel(decision, outcome)} · {outcome.decidedBy} ·{" "}
                {formatDate(outcome.decidedAt)}
              </p>
            </div>
            <Link
              href={`/brief/${decision.productId}/`}
              className="shrink-0 text-secondary font-medium text-blue-700 hover:text-blue-800"
            >
              Brief
            </Link>
          </div>
        );
      })}
    </div>
  );
}
