"use client";

import { RotateCcw } from "lucide-react";
import type { BriefData } from "@/domain/brief";
import type { DecisionCriterion } from "@/domain/types";
import { cn } from "@/lib/utils";

export function DecisionMatrix({
  brief,
  defaultCriteria,
  onCriteriaChange,
  useActuals,
  onUseActualsChange,
  defaultRanks,
}: {
  brief: BriefData;
  defaultCriteria: DecisionCriterion[];
  onCriteriaChange: (criteria: DecisionCriterion[]) => void;
  useActuals: boolean;
  onUseActualsChange: (value: boolean) => void;
  defaultRanks: Map<string, number>;
}) {
  const { criteria, scoredOptions } = brief;
  const recommended = scoredOptions[0];

  const reset = () => {
    onCriteriaChange(defaultCriteria);
    onUseActualsChange(false);
  };

  return (
    <section id="decision-matrix" data-tour="decision-matrix" className="mt-5 print-break">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-secondary font-semibold uppercase tracking-[0.12em] text-zinc-500">
          Decision matrix
        </h2>
        <p className="text-eyebrow text-zinc-500">
          {useActuals ? "Actuals-based cost and schedule" : "Scores 1 to 5, 5 = best"}
        </p>
      </div>

      <div className="no-print mt-2 rounded-[2px] border border-zinc-200 bg-zinc-50 px-3 py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-secondary font-semibold text-zinc-700">Tune the weights</p>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-[2px] border border-zinc-300 bg-white px-2 py-1 text-caption font-medium text-zinc-700 hover:border-zinc-400"
          >
            <RotateCcw size={11} />
            Reset to defaults
          </button>
        </div>
        <div className="mt-2 grid gap-x-4 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
          {criteria.map((criterion) => (
            <label key={criterion.key} className="block">
              <span className="flex items-baseline justify-between gap-2 text-caption text-zinc-600">
                <span>{criterion.label}</span>
                <span className="font-mono tabular">
                  {Math.round(criterion.weight * 100)}%
                </span>
              </span>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={Math.round(criterion.weight * 100)}
                aria-label={`${criterion.label} weight`}
                onChange={(event) => {
                  const weight = Number(event.target.value) / 100;
                  onCriteriaChange(
                    criteria.map((item) =>
                      item.key === criterion.key ? { ...item, weight } : item,
                    ),
                  );
                }}
                className="mt-1 w-full accent-blue-700"
              />
            </label>
          ))}
        </div>
        <label className="mt-2 flex items-start gap-2 text-secondary leading-5 text-zinc-700">
          <input
            id="score-with-actuals"
            type="checkbox"
            checked={useActuals}
            onChange={(event) => onUseActualsChange(event.target.checked)}
            className="mt-0.5 accent-blue-700"
          />
          <span>
            Score cost and schedule from actuals
            <span className="block text-caption text-zinc-500">
              Lowest cost and shortest schedule become 5; the other options scale from
              there. The five criteria and their weights are unchanged.
            </span>
          </span>
        </label>
      </div>

      <p className="mt-2 text-[11px] text-muted sm:hidden">
        Swipe sideways to see every column →
      </p>
      <div className="mt-1 overflow-x-auto rounded-[2px] border border-zinc-200">
        <table className="w-full min-w-[720px] border-collapse text-left sm:min-w-0">
          <thead>
            <tr className="border-b border-zinc-200 bg-zinc-50">
              <th className="px-2 py-1.5 text-eyebrow font-semibold uppercase tracking-wide text-zinc-500">
                Option
              </th>
              {criteria.map((criterion) => (
                <th
                  key={criterion.key}
                  className="px-1.5 py-1.5 text-center text-eyebrow font-semibold uppercase tracking-wide text-zinc-500"
                  title={`Weight ${Math.round(criterion.weight * 100)}%`}
                >
                  {criterion.label}
                </th>
              ))}
              <th className="px-1.5 py-1.5 text-center text-eyebrow font-semibold uppercase tracking-wide text-zinc-500">
                Cost ($M)
              </th>
              <th className="px-1.5 py-1.5 text-center text-eyebrow font-semibold uppercase tracking-wide text-zinc-500">
                Weeks
              </th>
              <th className="px-1.5 py-1.5 text-center text-eyebrow font-semibold uppercase tracking-wide text-zinc-500">
                Mass (g)
              </th>
              <th className="px-2 py-1.5 text-center text-eyebrow font-semibold uppercase tracking-wide text-zinc-500">
                Weighted
              </th>
            </tr>
          </thead>
          <tbody>
            {scoredOptions.map((scored, index) => {
              const option = scored.option;
              const isRecommended = recommended?.option.id === option.id;
              const defaultRank = defaultRanks.get(option.id);
              const rankChanged = defaultRank !== undefined && defaultRank !== index + 1;
              return (
                <tr
                  key={option.id}
                  className={cn(
                    "border-b border-zinc-100 align-top last:border-0",
                    isRecommended ? "bg-blue-50/60" : "",
                  )}
                >
                  <td className="max-w-[210px] px-2 py-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-mono text-caption font-semibold text-zinc-500">
                        {option.id.toUpperCase()}
                      </span>
                      {isRecommended ? (
                        <span className="rounded-full bg-blue-700 px-1.5 py-0.5 text-eyebrow font-semibold uppercase tracking-wide text-white">
                          Recommended
                        </span>
                      ) : null}
                      {rankChanged ? (
                        <span className="text-eyebrow text-zinc-500">
                          was #{defaultRank}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-0.5 text-secondary font-medium leading-5 text-zinc-900">
                      {option.label}
                    </p>
                    <p className="mt-0.5 text-eyebrow leading-3 text-zinc-500">
                      {option.complianceEffect}
                    </p>
                  </td>
                  {criteria.map((criterion) => (
                    <td
                      key={criterion.key}
                      className="px-1.5 py-2 text-center font-mono text-secondary text-zinc-700 tabular"
                    >
                      {option.scores[criterion.key]}
                    </td>
                  ))}
                  <td className="px-1.5 py-2 text-center font-mono text-secondary text-zinc-700 tabular">
                    {option.costUsd?.toFixed(1) ?? "—"}
                  </td>
                  <td className="px-1.5 py-2 text-center font-mono text-secondary text-zinc-700 tabular">
                    {option.scheduleWeeks ?? "—"}
                  </td>
                  <td className="px-1.5 py-2 text-center font-mono text-secondary text-zinc-700 tabular">
                    {option.massGrams ?? "—"}
                  </td>
                  <td className="px-2 py-2 text-center font-mono text-body font-semibold text-zinc-900 tabular">
                    {scored.score.toFixed(1)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-1.5 text-eyebrow text-zinc-500">
        Weights:{" "}
        {criteria
          .map((criterion) => `${criterion.label} ${Math.round(criterion.weight * 100)}%`)
          .join(" · ")}
        . The weighted score is a decision aid, not a substitute for judgment.
      </p>
    </section>
  );
}
