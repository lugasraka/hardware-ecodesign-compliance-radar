"use client";

import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { clauses } from "@/data/clauses";
import { decisions } from "@/data/decisions";
import { instruments } from "@/data/instruments";
import { milestones } from "@/data/milestones";
import { products } from "@/data/products";
import { risks } from "@/data/risks";
import { DEMO_AS_OF, getPortfolioSummary } from "@/domain/engine";
import { addDays, formatDate } from "@/lib/date";
import { formatPct, formatUsd, sum } from "@/lib/utils";
import { DecisionList, DecisionLog } from "@/components/decision-list";
import { useDecisionOutcomes } from "@/components/decision-outcomes-provider";
import { isDecisionPending } from "@/domain/decision-outcomes";
import { MilestoneList } from "@/components/milestone-list";
import { PortfolioHeatmap } from "@/components/portfolio-heatmap";
import {
  CoverageBar,
  PageHeader,
  Panel,
  Stat,
  StatBand,
} from "@/components/primitives";
import { StartTourButton } from "@/components/start-tour-button";

const HERO_PRODUCT_ID = "phone-orbit-2028";
const HERO_DECISION_ID = "dec-art11-2028";

function highlightPhrase(text: string, phrase: string) {
  const index = text.indexOf(phrase);
  if (index === -1) return text;
  return (
    <>
      {text.slice(0, index)}
      <mark
        className="px-0.5 text-inherit"
        style={{ background: "linear-gradient(transparent 52%, #efc65b 52%)" }}
      >
        {phrase}
      </mark>
      {text.slice(index + phrase.length)}
    </>
  );
}

export default function PortfolioPage() {
  const summaries = getPortfolioSummary(products, clauses, instruments, DEMO_AS_OF);
  const allAssessments = summaries.flatMap((summary) => summary.assessments);
  const applicable = allAssessments.filter(
    (assessment) => assessment.overall !== "not_applicable",
  );

  const blockers = sum(summaries.map((summary) => summary.blockers));
  const productsWithBlockers = summaries.filter(
    (summary) => summary.blockers > 0,
  ).length;
  const late = sum(summaries.map((summary) => summary.late));
  const evidenceGaps = sum(summaries.map((summary) => summary.evidenceGaps));
  const exposure = summaries.reduce(
    (total, summary) => ({
      low: total.low + summary.exposureUsd.low,
      base: total.base + summary.exposureUsd.base,
      high: total.high + summary.exposureUsd.high,
    }),
    { low: 0, base: 0, high: 0 },
  );

  const coverage =
    summaries.reduce((total, summary) => total + summary.coverage, 0) /
    Math.max(1, summaries.length);
  const evidenceCoverage =
    applicable.length === 0
      ? 1
      : applicable.filter((assessment) => assessment.evidence === "sufficient")
          .length / applicable.length;

  const { outcomes } = useDecisionOutcomes();
  const pendingDecisions = decisions.filter((decision) =>
    isDecisionPending(decision, outcomes[decision.id]),
  );
  const dueSoon = pendingDecisions
    .filter(
      (decision) =>
        decision.decisionDate >= DEMO_AS_OF &&
        decision.decisionDate <= addDays(DEMO_AS_OF, 90),
    )
    .sort((a, b) => a.decisionDate.localeCompare(b.decisionDate));

  const topRisks = [...risks]
    .filter((risk) => risk.status !== "closed")
    .sort((a, b) => b.likelihood * b.impact - a.likelihood * a.impact)
    .slice(0, 4);

  const article11 = clauses.find(
    (clause) => clause.id === "eu-batt-art11-removability",
  );
  const article11Instrument = instruments.find(
    (instrument) => instrument.id === article11?.instrumentId,
  );
  const operativeClause = article11?.legalText.split("...")[0]?.trim() ?? "";

  return (
    <div>
      <PageHeader
        eyebrow={
          <>
            <span className="block font-semibold text-indigo">§ 01</span>
            <span className="block whitespace-nowrap">Q4 review</span>
            <span className="block whitespace-nowrap">Vol. 2026 · No 11</span>
            <span className="block whitespace-nowrap">20 Nov 2026</span>
          </>
        }
        title="What needs a decision."
        description={`${productsWithBlockers} products have market-access blockers. ${dueSoon.length} executive decisions are due in the next 90 days. Start with the battery decision, then scan the portfolio.`}
        actions={
          <>
            <Link
              href={`/products/${HERO_PRODUCT_ID}/`}
              className="inline-flex items-center gap-1.5 rounded-[3px] bg-indigo px-3.5 py-2 text-body font-semibold text-paper transition-colors hover:bg-indigo-deep"
            >
              Follow the battery decision
              <ArrowRight size={14} className="text-gold" />
            </Link>
            <StartTourButton className="lg:hidden" />
          </>
        }
      />

      <div className="mb-6 flex gap-6">
        <div className="hidden w-[124px] shrink-0 pt-3 font-mono text-[11px] uppercase leading-[1.55] tracking-[0.04em] text-muted lg:block">
          <span className="block font-semibold text-indigo">§ 02</span>
          <span className="block">Situation</span>
          <span className="block">at a glance</span>
        </div>
        <StatBand className="flex-1">
          <Stat
            label="Cannot sell as-is"
            value={`${productsWithBlockers} / ${products.length}`}
            unit="products blocked"
            detail={`${blockers} market-access findings across ${products.length} products`}
            tone="danger"
          />
          <Stat
            label="Decisions due · next 90 days"
            value={dueSoon.length}
            unit={dueSoon[0] ? `next ${formatDate(dueSoon[0].decisionDate)}` : "none due"}
            detail={`${pendingDecisions.length} pending in the decision register`}
            tone="info"
          />
          <Stat
            label="Revenue exposed"
            value={formatUsd(exposure.base)}
            detail={`${formatUsd(exposure.low)} – ${formatUsd(exposure.high)} range`}
            tone="danger"
          />
        </StatBand>
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_388px]">
        <div className="min-w-0 space-y-5">
          <Panel
            title="Consolidated schedule"
            description="Worst status per product and regulatory instrument. The cell number is market-access blockers, else at-risk findings."
            action={
              <span className="font-mono text-[11px] text-muted">
                {products.length} products · {clauses.length} clauses · {blockers} blockers
              </span>
            }
            bodyClassName="p-0"
          >
            <PortfolioHeatmap
              summaries={summaries}
              clauses={clauses}
              instruments={instruments}
              emphasisId={HERO_PRODUCT_ID}
            />
          </Panel>

          <section className="flex gap-6 border-t-[1.5px] border-ink pt-3">
            <div className="hidden w-[124px] shrink-0 font-mono text-[11px] uppercase leading-[1.55] tracking-[0.04em] text-muted lg:block">
              <span className="block font-semibold text-indigo">§ 03</span>
              <span className="block">Top risks</span>
              <span className="block">likelihood × impact</span>
            </div>
            <div className="min-w-0 flex-1">
              <div className="mb-3 flex flex-wrap items-baseline justify-end gap-2">
                <Link
                  href="/risks/"
                  className="text-secondary font-semibold text-indigo hover:text-indigo-deep"
                >
                  Full register →
                </Link>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {topRisks.map((risk) => {
                  const score = risk.likelihood * risk.impact;
                  return (
                    <div key={risk.id} className="flex items-start gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-ink font-mono text-[12px] font-semibold text-gold">
                        {score}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[12px] font-semibold leading-[1.3] text-ink">
                          {risk.title}
                        </p>
                        <p className="mt-1 text-[11px] leading-[1.4] text-muted">
                          {risk.owner} · due {formatDate(risk.dueDate)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </div>

        <div className="min-w-0 space-y-4">
          <Panel
            tour="portfolio-due"
            title="Decisions due"
            description="Ordered by decision date."
            action={
              <span className="rounded-[2px] border border-rule bg-paper px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-soft">
                {pendingDecisions.length} pending
              </span>
            }
            bodyClassName="p-0"
          >
            <DecisionList
              decisions={decisions}
              summaries={summaries}
              highlightId={HERO_DECISION_ID}
            />
          </Panel>

          {article11 ? (
            <section className="card px-4 py-3">
              <p className="whitespace-nowrap font-mono text-[11px] font-semibold uppercase tracking-normal text-indigo">
                {article11.articleRef} · {article11Instrument?.shortId} · from 18 Feb 2027
              </p>
              <p className="serif mt-2 text-[15px] leading-[1.55] text-ink">
                {highlightPhrase(operativeClause, "removable and replaceable")}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-2.5">
                <p className="text-[11px] text-muted">
                  Default rule for portable batteries. Derogations are narrow and
                  evidence-based.
                </p>
                <Link
                  href={`/products/${HERO_PRODUCT_ID}/#requirements`}
                  className="inline-flex shrink-0 items-center gap-1 text-secondary font-semibold text-indigo hover:text-indigo-deep"
                >
                  <FileText size={11} />
                  Ledger
                </Link>
              </div>
            </section>
          ) : null}
        </div>
      </div>

      <div className="mt-5 grid items-start gap-5 lg:grid-cols-3">
        <Panel title="Coverage" description="Unknown is not compliant.">
          <div className="space-y-4">
            <CoverageBar
              value={coverage}
              label="Assessment coverage"
              detail="Applicable clauses with a technical conformity test completed."
            />
            <CoverageBar
              value={evidenceCoverage}
              label="Evidence readiness"
              detail="Applicable clauses with sufficient evidence on file."
            />
            <CoverageBar
              value={1 - late / Math.max(1, applicable.length)}
              label="Schedule readiness"
              detail="Applicable clauses with a decision window still open."
            />
          </div>
          <div className="mt-4 border border-amber-200 bg-amber-50 px-3 py-2">
            <p className="text-secondary leading-5 text-amber-900">
              {evidenceGaps} evidence gaps across the portfolio. A technical pass without
              an artifact is still a market-access risk.
            </p>
          </div>
        </Panel>

        <Panel
          title="Regulatory watch"
          description="The next milestones that can change a program decision."
          action={
            <Link
              href="/pipeline/"
              className="text-secondary font-semibold text-indigo hover:text-indigo-deep"
            >
              Pipeline →
            </Link>
          }
        >
          <MilestoneList milestones={milestones} instruments={instruments} limit={4} />
        </Panel>

        <Panel
          tour="decision-log"
          title="Decision log"
          description="Decisions recorded in this browser. Open one to review the rationale or change it."
        >
          <DecisionLog decisions={decisions} summaries={summaries} />
        </Panel>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-3 font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
        <p>
          {formatPct(coverage)} assessment coverage · {formatPct(evidenceCoverage)}{" "}
          evidence readiness · {late} late items
        </p>
        <Link
          href="/methodology/#sources"
          className="text-indigo hover:text-indigo-deep"
        >
          Sources
        </Link>
      </div>
    </div>
  );
}
