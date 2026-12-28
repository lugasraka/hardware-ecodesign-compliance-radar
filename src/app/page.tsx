import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Radar } from "lucide-react";
import { CoverTourButton } from "@/components/cover-tour-button";
import { HighlightPhrase } from "@/components/highlight-phrase";
import { clauses } from "@/data/clauses";
import { decisions } from "@/data/decisions";
import { instruments } from "@/data/instruments";
import { products } from "@/data/products";
import { DEMO_AS_OF, getPortfolioSummary } from "@/domain/engine";
import { addDays, formatDate } from "@/lib/date";
import { formatUsd, sum } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: "Ecodesign Radar — ecodesign compliance workbench" },
  description:
    "A portfolio-level compliance workbench for hardware NPI: ecodesign, battery, energy-efficiency, and repairability law turned into gate deadlines, owners, and executive decisions.",
};

const HERO_PRODUCT_ID = "phone-orbit-2028";
const HERO_DECISION_ID = "dec-art11-2028";

const CONTENTS = [
  {
    href: "/portfolio/",
    label: "Portfolio review",
    note: "Blockers, decisions due, consolidated schedule, coverage",
  },
  {
    href: `/products/${HERO_PRODUCT_ID}/`,
    label: "Product workspace",
    note: "Requirements, schedule, repairability, evidence, risks",
  },
  {
    href: `/brief/${HERO_PRODUCT_ID}/`,
    label: "Executive brief",
    note: "One-page A4 summary and the full weighted brief",
  },
  {
    href: "/risks/",
    label: "Risk register",
    note: "5 × 5 matrix, owners, mitigations, contingency",
  },
  {
    href: "/pipeline/",
    label: "Regulatory pipeline",
    note: "Milestones, consultations, standards, advocacy",
  },
  {
    href: "/methodology/",
    label: "Methodology",
    note: "Four-state model, formulas, sources, limits",
  },
];

export default function CoverPage() {
  const summaries = getPortfolioSummary(products, clauses, instruments, DEMO_AS_OF);
  const blockers = sum(summaries.map((summary) => summary.blockers));
  const productsWithBlockers = summaries.filter(
    (summary) => summary.blockers > 0,
  ).length;
  const exposure = summaries.reduce(
    (total, summary) => ({
      low: total.low + summary.exposureUsd.low,
      base: total.base + summary.exposureUsd.base,
      high: total.high + summary.exposureUsd.high,
    }),
    { low: 0, base: 0, high: 0 },
  );
  const dueSoon = decisions.filter(
    (decision) =>
      decision.decisionDate >= DEMO_AS_OF &&
      decision.decisionDate <= addDays(DEMO_AS_OF, 90),
  );

  const article11 = clauses.find(
    (clause) => clause.id === "eu-batt-art11-removability",
  );
  const article11Instrument = instruments.find(
    (instrument) => instrument.id === article11?.instrumentId,
  );
  const operativeClause = article11?.legalText.split("...")[0]?.trim() ?? "";
  const heroSummary = summaries.find(
    (summary) => summary.product.id === HERO_PRODUCT_ID,
  );
  const heroDecision = decisions.find((decision) => decision.id === HERO_DECISION_ID);

  return (
    <main className="on-indigo min-h-screen bg-indigo text-[#e7ebf6]">
      <div className="mx-auto flex min-h-screen max-w-[1380px] flex-col px-5 pb-8 pt-5 sm:px-8 lg:px-12">
        <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-white/20 pb-4 font-mono text-[11px] uppercase tracking-[0.1em] text-[#9fb0d6]">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-body font-semibold tracking-[-0.01em] text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center border-[1.5px] border-gold text-gold">
              <Radar size={17} strokeWidth={1.9} />
            </span>
            <span className="font-sans">Ecodesign Radar</span>
          </Link>
          <p>Working prototype · Snapshot 20 Nov 2026 · Illustrative data</p>
        </header>

        <section className="grid flex-1 grid-cols-1 items-center gap-10 py-9 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-14 lg:py-10">
          <div className="min-w-0">
            <div aria-hidden className="h-[2px] w-16 bg-gold" />
            <h1 className="serif mt-5 text-title font-semibold tracking-[-0.02em] text-white sm:text-cover">
              What needs a decision.
            </h1>
            <p className="mt-5 max-w-xl text-lead leading-[1.55] text-[#c9d3ea]">
              A portfolio-level compliance workbench for hardware NPI. Ecodesign,
              battery, energy-efficiency, and repairability law turned into product
              assessments, gate deadlines, owners, and executive briefs.
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[#9fb0d6]">
              {instruments.length} instruments · {clauses.length} clauses ·{" "}
              {products.length} products · deterministic rule engine
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/portfolio/"
                className="inline-flex items-center gap-2 rounded-[3px] bg-gold px-5 py-3 text-body font-bold text-ink transition-colors hover:bg-gold-soft"
              >
                Enter the portfolio
                <ArrowRight size={15} />
              </Link>
              <CoverTourButton />
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-secondary">
              <Link
                href={`/brief/${HERO_PRODUCT_ID}/`}
                className="font-semibold text-[#e7ebf6] underline decoration-white/30 underline-offset-4 transition-colors hover:text-gold"
              >
                Read the executive brief →
              </Link>
              <Link
                href="/methodology/"
                className="text-[#c9d3ea] underline decoration-white/20 underline-offset-4 transition-colors hover:text-gold"
              >
                How the model works →
              </Link>
            </div>
          </div>

          <aside
            aria-label="Specimen from the workbench"
            className="min-w-0 border border-gold/50 bg-paper text-ink"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule px-5 py-3 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
              <span>Specimen · from the workbench</span>
              <span className="font-semibold text-indigo">As of 20 Nov 2026</span>
            </div>

            <div className="grid grid-cols-3 border-b border-rule">
              <div className="px-4 py-3.5 sm:px-5">
                <p className="label">Cannot sell as-is</p>
                <p className="mt-1 text-lead font-extrabold leading-none tracking-[-0.03em] text-red-700 tabular sm:text-stat">
                  {productsWithBlockers} / {products.length}
                </p>
                <p className="mt-1 text-[11px] leading-4 text-muted">
                  {blockers} market-access findings
                </p>
              </div>
              <div className="border-l border-rule px-4 py-3.5 sm:px-5">
                <p className="label">Decisions due</p>
                <p className="mt-1 text-lead font-extrabold leading-none tracking-[-0.03em] text-indigo tabular sm:text-stat">
                  {dueSoon.length}
                </p>
                <p className="mt-1 text-[11px] leading-4 text-muted">
                  within 90 days
                </p>
              </div>
              <div className="border-l border-rule px-4 py-3.5 sm:px-5">
                <p className="label">Revenue exposed</p>
                <p className="mt-1 text-lead font-extrabold leading-none tracking-[-0.03em] text-red-700 tabular sm:text-stat">
                  {formatUsd(exposure.base)}
                </p>
                <p className="mt-1 text-[11px] leading-4 text-muted">
                  {formatUsd(exposure.low)} – {formatUsd(exposure.high)}
                </p>
              </div>
            </div>

            {article11 ? (
              <div className="px-5 py-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-normal text-indigo sm:whitespace-nowrap">
                  {article11.articleRef} · {article11Instrument?.shortId} · from 18 Feb 2027
                </p>
                <blockquote className="serif mt-2.5 border-l-2 border-gold pl-4 text-lead leading-[1.55] text-ink">
                  <HighlightPhrase
                    text={operativeClause}
                    phrase="removable and replaceable"
                  />
                </blockquote>

                <ol className="mt-4 space-y-1.5 border-t border-rule pt-3 text-secondary leading-[1.45] text-ink-soft">
                  <li className="flex gap-2.5">
                    <span className="font-mono text-[11px] text-muted">01</span>
                    <span>
                      <strong className="font-semibold text-ink">Orbit 2028</strong>:
                      professional-serviceable battery, not user-removable.
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="font-mono text-[11px] text-muted">02</span>
                    <span>
                      Can’t sell as-is in the EU from 18 Feb 2027 unless a derogation
                      applies.
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="font-mono text-[11px] text-muted">03</span>
                    <span>
                      EVT gate 15 Sep 2027 → decision due{" "}
                      {heroDecision ? formatDate(heroDecision.decisionDate) : "17 Feb 2027"}
                      {" "}· {heroSummary ? formatUsd(heroSummary.exposureUsd.base) : "$9.1B"} exposed.
                    </span>
                  </li>
                </ol>

                <div className="mt-4 border-t border-rule pt-3">
                  <Link
                    href={`/products/${HERO_PRODUCT_ID}/`}
                    className="inline-flex items-center gap-1.5 text-secondary font-semibold text-indigo hover:text-indigo-deep"
                  >
                    Open the Orbit 2028 workspace
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ) : null}
          </aside>
        </section>

        <section className="border-t border-white/20 pt-5">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
            <div>
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                Inside the workbench
              </h2>
              <ol className="mt-3 grid gap-x-8 sm:grid-cols-2">
                {CONTENTS.map((item, index) => (
                  <li key={item.href} className="flex gap-3 border-t border-white/10 py-2">
                    <span className="pt-0.5 font-mono text-[11px] text-[#8fa2cc]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">
                      <Link
                        href={item.href}
                        className="text-[13px] font-semibold text-white underline decoration-white/25 underline-offset-4 transition-colors hover:text-gold"
                      >
                        {item.label}
                      </Link>
                      <span className="mt-0.5 block text-caption leading-[1.45] text-[#b9c5e2]">
                        {item.note}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="text-secondary leading-[1.65] text-[#b9c5e2]">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                About this demo
              </h2>
              <p className="mt-3">
                Illustrative product and program data, and a curated regulatory
                snapshot last verified on 20 Nov 2026. Not legal advice, and not
                affiliated with any hardware manufacturer.
              </p>
              <p className="mt-2">
                The rules are deterministic and traceable, with no LLM in the
                compliance path. The app is a static export: no database, accounts, or
                server runtime.
              </p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-secondary">
                <Link
                  href="/about/"
                  className="font-semibold text-[#e7ebf6] underline decoration-white/30 underline-offset-4 hover:text-gold"
                >
                  About this demo
                </Link>
                <Link
                  href="/changelog/"
                  className="text-[#c9d3ea] underline decoration-white/20 underline-offset-4 hover:text-gold"
                >
                  Data changelog
                </Link>
                <Link
                  href="/methodology/#sources"
                  className="text-[#c9d3ea] underline decoration-white/20 underline-offset-4 hover:text-gold"
                >
                  Sources
                </Link>
              </div>
            </div>
          </div>

          <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/20 pt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[#8fa2cc]">
            <p>Illustrative product data · Not legal advice</p>
            <p>Ecodesign Radar · Working prototype</p>
          </footer>
        </section>
      </div>
    </main>
  );
}
