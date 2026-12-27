import Link from "next/link";
import type { Clause, Instrument, OverallStatus, ProductSummary } from "@/domain/types";
import { cn } from "@/lib/utils";
import { Legend, StatusPill } from "@/components/primitives";

const KEY_INSTRUMENTS = [
  { id: "eu-2023-1670", label: "Phones", short: "1670" },
  { id: "eu-2023-1542", label: "Battery", short: "1542" },
  { id: "eu-2025-2052", label: "Power", short: "2052" },
  { id: "eu-2023-1669", label: "Energy", short: "1669" },
  { id: "eu-2024-1781", label: "ESPR", short: "DPP" },
  { id: "fr-repairability", label: "France", short: "repair" },
  { id: "us-ca-right-to-repair", label: "US-CA", short: "repair" },
  { id: "us-doe-eps", label: "US DOE", short: "CEC" },
];

const CELL_STYLES: Record<OverallStatus, string> = {
  non_compliant: "bg-red-600 text-surface",
  at_risk: "bg-amber-400 text-ink",
  unknown: "bg-violet-600 text-surface",
  compliant: "bg-emerald-700 text-surface",
  not_applicable: "bg-zinc-50 text-muted",
};

function worstStatus(statuses: OverallStatus[]): OverallStatus {
  if (statuses.includes("non_compliant")) return "non_compliant";
  if (statuses.includes("at_risk")) return "at_risk";
  if (statuses.includes("unknown")) return "unknown";
  if (statuses.includes("compliant")) return "compliant";
  return "not_applicable";
}

export function PortfolioHeatmap({
  summaries,
  clauses,
  instruments,
  emphasisId,
}: {
  summaries: ProductSummary[];
  clauses: Clause[];
  instruments: Instrument[];
  emphasisId?: string;
}) {
  const instrumentById = new Map(instruments.map((instrument) => [instrument.id, instrument]));
  const clauseIdsByInstrument = new Map<string, Set<string>>();
  for (const clause of clauses) {
    const set = clauseIdsByInstrument.get(clause.instrumentId) ?? new Set<string>();
    set.add(clause.id);
    clauseIdsByInstrument.set(clause.instrumentId, set);
  }

  return (
    <div className="px-3 pb-3 pt-3 sm:px-4 sm:pb-4">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[672px] border-collapse text-left">
          <caption className="sr-only">
            Worst status per product and regulatory instrument. Cell numbers show
            market-access blockers, or at-risk findings when there are no blockers.
          </caption>
          <thead>
            <tr className="border-b border-ink">
              <th
                scope="col"
                className="sticky left-0 z-10 w-[142px] bg-surface px-2 pb-2 text-left font-sans text-[12px] font-semibold uppercase tracking-[0.04em] text-muted"
              >
                Product
              </th>
              {KEY_INSTRUMENTS.map((instrument) => (
                <th
                  key={instrument.id}
                  scope="col"
                  className="px-0.5 pb-2 text-center font-sans text-[12px] font-semibold uppercase leading-[1.25] tracking-[0.01em] text-muted"
                  title={instrumentById.get(instrument.id)?.title}
                >
                  {instrument.label}
                  <span className="block font-mono text-[11px] font-normal tracking-[0.04em] text-muted">
                    {instrument.short}
                  </span>
                </th>
              ))}
              <th
                scope="col"
                className="w-[68px] px-1 pb-2 text-center font-sans text-[12px] font-semibold uppercase leading-[1.25] tracking-[0.02em] text-muted"
              >
                Overall
              </th>
            </tr>
          </thead>
          <tbody>
            {summaries.map((summary) => {
              const product = summary.product;
              const emphasized = product.id === emphasisId;
              return (
                <tr
                  key={product.id}
                  className={cn(
                    "group border-b border-rule transition-colors last:border-0",
                    emphasized ? "bg-ink" : "hover:bg-ink",
                  )}
                >
                  <th
                    scope="row"
                    className={cn(
                      "sticky left-0 z-10 px-2 py-1.5 font-normal",
                      emphasized
                        ? "bg-ink"
                        : "bg-surface group-hover:bg-ink",
                    )}
                  >
                    <Link
                      href={`/products/${product.id}/`}
                      className={cn(
                        "flex items-baseline gap-1.5 text-[12.5px] font-semibold leading-tight transition-colors",
                        emphasized
                          ? "text-surface"
                          : "text-ink group-hover:text-surface",
                      )}
                    >
                      {emphasized ? (
                        <span
                          aria-hidden
                          className="inline-block h-[7px] w-[7px] shrink-0 translate-y-[-1px] bg-gold"
                        />
                      ) : null}
                      {product.shortName}
                    </Link>
                    <span
                      className={cn(
                        "mt-0.5 block text-[11px] capitalize leading-tight transition-colors",
                        emphasized
                          ? "text-[#aeb3c2]"
                          : "text-muted group-hover:text-[#aeb3c2]",
                      )}
                    >
                      {product.category.replace("_", " ")}
                      {emphasized ? " · the ask" : ` · ${product.status.replace("_", " ")}`}
                    </span>
                  </th>
                  {KEY_INSTRUMENTS.map((instrument) => {
                    const clauseIds = clauseIdsByInstrument.get(instrument.id);
                    const matches = summary.assessments.filter((assessment) =>
                      clauseIds?.has(assessment.clauseId),
                    );
                    const applicable = matches.filter(
                      (assessment) => assessment.overall !== "not_applicable",
                    );
                    const status = worstStatus(matches.map((match) => match.overall));
                    const blockers = applicable.filter(
                      (assessment) => assessment.overall === "non_compliant",
                    ).length;
                    const atRisk = applicable.filter(
                      (assessment) => assessment.overall === "at_risk",
                    ).length;

                    if (applicable.length === 0) {
                      return (
                        <td key={instrument.id} className="px-[3px] py-1">
                          <span
                            className={cn(
                              "flex h-7 items-center justify-center rounded-[2px] font-mono text-[12px]",
                              emphasized
                                ? "text-[#aeb3c2]"
                                : "text-muted group-hover:text-[#aeb3c2]",
                            )}
                            title={`${instrumentById.get(instrument.id)?.shortId}: not applicable`}
                          >
                            —
                          </span>
                        </td>
                      );
                    }

                    return (
                      <td key={instrument.id} className="px-[3px] py-1">
                        <span
                          className={cn(
                            "flex h-7 items-center justify-center rounded-[2px] font-mono text-[11px] font-semibold tabular",
                            CELL_STYLES[status],
                          )}
                          title={`${instrumentById.get(instrument.id)?.shortId}: ${applicable.length} applicable, ${blockers} non-compliant, ${atRisk} at risk`}
                        >
                          {blockers > 0 ? blockers : atRisk > 0 ? atRisk : applicable.length}
                        </span>
                      </td>
                    );
                  })}
                  <td className="px-1 py-1.5 text-center">
                    <StatusPill status={summary.overall} compact />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-3">
        <Legend
          items={[
            { label: "Non-compliant", className: "bg-red-600" },
            { label: "At risk", className: "bg-amber-400" },
            { label: "Unknown", className: "bg-violet-600" },
            { label: "Compliant", className: "bg-emerald-700" },
            { label: "Not applicable", className: "bg-zinc-200" },
          ]}
        />
        <p className="text-[11px] text-muted">
          Cell = market-access blockers, else at-risk findings.
        </p>
      </div>
    </div>
  );
}
