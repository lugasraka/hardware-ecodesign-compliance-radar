import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { BriefData } from "@/domain/brief";
import { getChosenOptionLabel } from "@/domain/decision-outcomes";
import type { DecisionOutcome } from "@/domain/types";
import { formatDate } from "@/lib/date";
import { cn, formatUsd } from "@/lib/utils";

export function BriefFull({
  brief,
  outcome,
  matrix,
}: {
  brief: BriefData;
  outcome?: DecisionOutcome;
  matrix?: React.ReactNode;
}) {
  const {
    product,
    summary,
    decision,
    topRisks,
    ask,
    whyNow,
    owners,
    primaryClause,
    primaryInstrument,
  } = brief;

  return (
    <div>
      <article className="mx-auto max-w-[920px] rounded-[3px] border border-rule bg-surface px-6 py-7 sm:px-9 sm:py-9">
        <header className="border-b-2 border-ink pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo">
              Executive decision brief
            </p>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-muted">
              Illustrative · internal working draft
            </p>
          </div>
          <h1 className="serif mt-2.5 text-[28px] font-semibold leading-[1.15] tracking-[-0.01em] text-ink">
            {decision.title}
          </h1>
          <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1.5 text-caption sm:grid-cols-5">
            {[
              { label: "Product", value: product.name },
              { label: "Decision owner", value: decision.owner },
              { label: "Decision date", value: formatDate(decision.decisionDate) },
              { label: "Prepared", value: formatDate("2026-11-20") },
              { label: "Status", value: outcome?.status ?? decision.status },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-eyebrow uppercase tracking-[0.1em] text-zinc-500">
                  {item.label}
                </p>
                <p className="mt-0.5 font-medium leading-5 text-zinc-800">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </header>

        <section className="mt-5 rounded-[2px] border border-blue-200 bg-blue-50 px-4 py-3 print-break">
          <p className="text-eyebrow font-semibold uppercase tracking-[0.14em] text-blue-700">
            The ask
          </p>
          <p className="mt-1 text-body font-semibold leading-5 text-blue-950">{ask}</p>
        </section>

        <section className="mt-5 print-break">
          <h2 className="text-secondary font-semibold uppercase tracking-[0.12em] text-zinc-500">
            Why now
          </h2>
          <ul className="mt-2 space-y-1.5">
            {whyNow.map((line) => (
              <li key={line} className="flex gap-2 text-secondary leading-5 text-zinc-700">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
                {line}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4 print-break">
          {[
            {
              label: "Market-access blockers",
              value: summary.blockers,
              tone: "text-red-700",
            },
            { label: "At-risk findings", value: summary.atRisk, tone: "text-amber-700" },
            { label: "Evidence gaps", value: summary.evidenceGaps, tone: "text-amber-700" },
            {
              label: "Revenue at risk",
              value: formatUsd(summary.exposureUsd.base),
              tone: "text-zinc-950",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-[2px] border border-zinc-200 bg-zinc-50 px-3 py-2"
            >
              <p className="text-eyebrow uppercase tracking-[0.1em] text-zinc-500">
                {item.label}
              </p>
              <p className={cn("mt-0.5 text-lg font-semibold tabular", item.tone)}>
                {item.value}
              </p>
            </div>
          ))}
        </section>

        {matrix}

        <section className="mt-5 rounded-[2px] border border-emerald-200 bg-emerald-50 px-4 py-3 print-break">
          <p className="text-eyebrow font-semibold uppercase tracking-[0.14em] text-emerald-700">
            Recommendation
          </p>
          <p className="mt-1 text-body leading-5 text-emerald-950">
            {decision.recommendation}
          </p>
        </section>

        {outcome ? (
          <section className="mt-4 rounded-[2px] border border-blue-200 bg-blue-50 px-4 py-3 print-break">
            <p className="text-eyebrow font-semibold uppercase tracking-[0.14em] text-blue-700">
              Decision record
            </p>
            <p className="mt-1 text-body font-semibold leading-5 text-blue-950">
              Option {outcome.chosenOptionId?.toUpperCase() ?? "—"} ·{" "}
              {getChosenOptionLabel(decision, outcome)}
            </p>
            <p className="mt-1 text-secondary leading-5 text-blue-900">
              Decided by {outcome.decidedBy} on {formatDate(outcome.decidedAt)}.{" "}
              {outcome.rationale}
            </p>
            {outcome.conditions ? (
              <p className="mt-1 text-secondary leading-5 text-blue-900">
                Conditions: {outcome.conditions}
              </p>
            ) : null}
            {outcome.reviewTrigger ? (
              <p className="mt-1 text-secondary leading-5 text-blue-900">
                Review trigger: {outcome.reviewTrigger}
              </p>
            ) : null}
            {outcome.acceptedRiskIds.length > 0 ? (
              <p className="mt-1 text-secondary leading-5 text-blue-900">
                Accepted risks:{" "}
                {outcome.acceptedRiskIds
                  .map((id) => topRisks.find((risk) => risk.id === id)?.title ?? id)
                  .join("; ")}
              </p>
            ) : null}
          </section>
        ) : null}

        <section className="mt-4 grid gap-4 sm:grid-cols-2 print-break">
          <div>
            <h2 className="text-secondary font-semibold uppercase tracking-[0.12em] text-zinc-500">
              What would change the recommendation
            </h2>
            <p className="mt-1.5 text-secondary leading-5 text-zinc-700">
              {decision.whatWouldChange}
            </p>
          </div>
          <div>
            <h2 className="text-secondary font-semibold uppercase tracking-[0.12em] text-zinc-500">
              Dissent and open questions
            </h2>
            <p className="mt-1.5 text-secondary leading-5 text-zinc-700">
              {decision.dissent ?? "No dissent recorded."}
            </p>
          </div>
        </section>

        <section className="mt-5 print-break">
          <h2 className="text-secondary font-semibold uppercase tracking-[0.12em] text-zinc-500">
            Owners and gates
          </h2>
          <p className="mt-2 text-[11px] text-muted sm:hidden">
            Swipe sideways to see every column →
          </p>
          <div className="mt-1 overflow-x-auto rounded-[2px] border border-zinc-200">
            <table className="w-full min-w-[560px] border-collapse text-left sm:min-w-0">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50">
                  {["Workstream", "Accountable owner", "Lock-in gate", "Required by"].map(
                    (header) => (
                      <th
                        key={header}
                        className="px-2 py-1.5 text-eyebrow font-semibold uppercase tracking-wide text-zinc-500"
                      >
                        {header}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {owners.map((owner) => (
                  <tr key={owner.workstream} className="border-b border-zinc-100 last:border-0">
                    <td className="px-2 py-1.5 text-caption text-zinc-700">
                      {owner.workstream}
                    </td>
                    <td className="px-2 py-1.5 text-caption text-zinc-600">
                      {owner.owner}
                    </td>
                    <td className="px-2 py-1.5 font-mono text-caption text-zinc-600">
                      {owner.gate}
                    </td>
                    <td className="px-2 py-1.5 font-mono text-caption text-zinc-600">
                      {formatDate(owner.requiredBy)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {topRisks.length > 0 ? (
          <section className="mt-5 print-break">
            <h2 className="text-secondary font-semibold uppercase tracking-[0.12em] text-zinc-500">
              Top risks
            </h2>
            <div className="mt-2 space-y-1.5">
              {topRisks.map((risk) => (
                <div
                  key={risk.id}
                  className="flex items-start justify-between gap-3 rounded-[2px] border border-zinc-200 px-2.5 py-1.5"
                >
                  <div>
                    <p className="text-caption font-medium text-zinc-800">{risk.title}</p>
                    <p className="mt-0.5 text-eyebrow text-zinc-500">
                      {risk.owner} · due {formatDate(risk.dueDate)}
                    </p>
                  </div>
                  <span className="font-mono text-secondary font-semibold text-zinc-800">
                    {risk.likelihood * risk.impact}
                  </span>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <section className="mt-5 border-t border-zinc-200 pt-3 print-break">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-eyebrow leading-5 text-zinc-500">
              {primaryClause && primaryInstrument ? (
                <>
                  Primary constraint: {primaryInstrument.shortId} ·{" "}
                  {primaryClause.articleRef}. Full clause library and predicate traces
                  are in the requirement ledger.
                </>
              ) : (
                <>Full clause library and predicate traces are in the requirement ledger.</>
              )}
            </p>
            <Link
              href={`/products/${product.id}/`}
              className="inline-flex items-center gap-1 text-eyebrow font-medium text-blue-700 hover:text-blue-800"
            >
              Requirement ledger
              <ArrowUpRight size={9} />
            </Link>
          </div>
          <p className="mt-2 text-eyebrow leading-5 text-zinc-500">
            Illustrative product and program data. Regulatory data last verified 20 Nov
            2026. Not legal advice. Built for electronics and hardware product teams.
            Prepared with a deterministic rule engine; no LLM is used in the compliance
            path.
          </p>
        </section>
      </article>
    </div>
  );
}
