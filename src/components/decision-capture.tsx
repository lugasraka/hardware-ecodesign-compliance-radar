"use client";

import { useState } from "react";
import { Pencil, RotateCcw } from "lucide-react";
import { useDecisionOutcomes } from "@/components/decision-outcomes-provider";
import type { BriefData } from "@/domain/brief";
import { getChosenOptionLabel } from "@/domain/decision-outcomes";
import { DEMO_AS_OF } from "@/domain/engine";
import type { DecisionOutcome } from "@/domain/types";
import { formatDate } from "@/lib/date";

export function DecisionCapture({
  brief,
  outcome,
}: {
  brief: BriefData;
  outcome?: DecisionOutcome;
}) {
  const { recordOutcome, clearOutcome } = useDecisionOutcomes();
  const defaultOptionId = brief.scoredOptions[0]?.option.id ?? "";

  const [editing, setEditing] = useState(!outcome);
  const [chosenOptionId, setChosenOptionId] = useState(
    outcome?.chosenOptionId ?? defaultOptionId,
  );
  const [decidedBy, setDecidedBy] = useState(
    outcome?.decidedBy ?? brief.decision.owner,
  );
  const [decidedAt, setDecidedAt] = useState(outcome?.decidedAt ?? DEMO_AS_OF);
  const [rationale, setRationale] = useState(outcome?.rationale ?? "");
  const [conditions, setConditions] = useState(outcome?.conditions ?? "");
  const [reviewTrigger, setReviewTrigger] = useState(outcome?.reviewTrigger ?? "");
  const [acceptedRiskIds, setAcceptedRiskIds] = useState<string[]>(
    outcome?.acceptedRiskIds ?? [],
  );
  const [error, setError] = useState<string | null>(null);

  const selected = brief.decision.options.find(
    (option) => option.id === chosenOptionId,
  );
  const requiresRisk = (selected?.scores.confidence ?? 5) <= 2;

  const startEdit = () => {
    setChosenOptionId(outcome?.chosenOptionId ?? defaultOptionId);
    setDecidedBy(outcome?.decidedBy ?? brief.decision.owner);
    setDecidedAt(outcome?.decidedAt ?? DEMO_AS_OF);
    setRationale(outcome?.rationale ?? "");
    setConditions(outcome?.conditions ?? "");
    setReviewTrigger(outcome?.reviewTrigger ?? "");
    setAcceptedRiskIds(outcome?.acceptedRiskIds ?? []);
    setError(null);
    setEditing(true);
  };

  const toggleRisk = (id: string) => {
    setAcceptedRiskIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
    setError(null);
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!decidedBy.trim()) {
      setError("Enter who made the decision.");
      return;
    }
    if (!rationale.trim()) {
      setError("Record a rationale for the decision.");
      return;
    }
    if (requiresRisk && acceptedRiskIds.length === 0) {
      setError("Choose at least one accepted risk for a low-confidence option.");
      return;
    }

    recordOutcome({
      decisionId: brief.decision.id,
      status: "decided",
      chosenOptionId,
      decidedAt,
      decidedBy: decidedBy.trim(),
      rationale: rationale.trim(),
      acceptedRiskIds,
      conditions: conditions.trim() || undefined,
      reviewTrigger: reviewTrigger.trim() || undefined,
    });
    setEditing(false);
    setError(null);
  };

  return (
    <section
      id="decision-capture"
      data-tour="decision-capture"
      className="no-print mt-5 rounded-[3px] border border-zinc-200 bg-white px-5 py-4"
    >
      {outcome && !editing ? (
        <div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="label text-blue-700">
                Decision record · saved in this browser
              </p>
              <p className="mt-1 text-lead font-semibold text-zinc-900">
                Option {outcome.chosenOptionId?.toUpperCase() ?? "—"} ·{" "}
                {getChosenOptionLabel(brief.decision, outcome)}
              </p>
              <p className="mt-1 text-body leading-5 text-zinc-600">
                {outcome.decidedBy} · {formatDate(outcome.decidedAt)} ·{" "}
                {outcome.rationale}
              </p>
            </div>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={startEdit}
                className="inline-flex items-center gap-1.5 rounded-[2px] border border-zinc-300 px-2.5 py-1.5 text-secondary font-medium text-zinc-700 hover:border-zinc-400"
              >
                <Pencil size={12} />
                Edit decision
              </button>
              <button
                type="button"
                onClick={() => clearOutcome(brief.decision.id)}
                className="inline-flex items-center gap-1.5 rounded-[2px] border border-zinc-300 px-2.5 py-1.5 text-secondary font-medium text-zinc-700 hover:border-zinc-400"
              >
                <RotateCcw size={12} />
                Clear record
              </button>
            </div>
          </div>
          <p className="mt-2 text-secondary leading-5 text-zinc-500">
            This record appears in the brief and in the copied or printed output. It is
            not shared or sent anywhere.
          </p>
        </div>
      ) : (
        <form onSubmit={submit}>
          <p className="label text-blue-700">Decision record</p>
          <h2 className="mt-1 text-lead font-semibold tracking-tight text-zinc-950">
            Record this decision
          </h2>
          <p className="mt-1 text-body leading-5 text-zinc-500">
            Saved in this browser only. The brief and copied or printed output will
            include it.
          </p>

          <fieldset className="mt-4">
            <legend className="label mb-1.5">Chosen option</legend>
            <div className="space-y-1.5">
              {brief.decision.options.map((option) => (
                <label
                  key={option.id}
                  className="flex cursor-pointer items-start gap-2.5 rounded-[2px] border border-zinc-200 px-3 py-2 hover:border-blue-200"
                >
                  <input
                    type="radio"
                    name={`decision-${brief.decision.id}`}
                    value={option.id}
                    checked={chosenOptionId === option.id}
                    onChange={() => {
                      setChosenOptionId(option.id);
                      setError(null);
                    }}
                    className="mt-0.5 accent-blue-700"
                  />
                  <span>
                    <span className="block text-body font-medium text-zinc-900">
                      {option.id.toUpperCase()} · {option.label}
                    </span>
                    <span className="mt-0.5 block text-secondary leading-5 text-zinc-500">
                      Confidence {option.scores.confidence}/5 · {option.complianceEffect}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          {requiresRisk ? (
            <fieldset className="mt-4 rounded-[2px] border border-amber-200 bg-amber-50 px-3 py-2.5">
              <legend className="text-secondary font-semibold text-amber-900">
                Accepted risks — required for this low-confidence option
              </legend>
              <div className="mt-1.5 space-y-1.5">
                {brief.topRisks.map((risk) => (
                  <label
                    key={risk.id}
                    className="flex cursor-pointer items-start gap-2 text-secondary leading-5 text-amber-950"
                  >
                    <input
                      type="checkbox"
                      checked={acceptedRiskIds.includes(risk.id)}
                      onChange={() => toggleRisk(risk.id)}
                      className="mt-0.5 accent-amber-700"
                    />
                    <span>{risk.title}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ) : null}

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="decision-decided-by" className="label">
                Decided by
              </label>
              <input
                id="decision-decided-by"
                value={decidedBy}
                onChange={(event) => setDecidedBy(event.target.value)}
                className="mt-1.5 w-full rounded-[2px] border border-zinc-300 px-2.5 py-2 text-body outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label htmlFor="decision-decided-at" className="label">
                Decision date
              </label>
              <input
                id="decision-decided-at"
                type="date"
                value={decidedAt}
                onChange={(event) => setDecidedAt(event.target.value)}
                className="mt-1.5 w-full rounded-[2px] border border-zinc-300 px-2.5 py-2 text-body outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="mt-3">
            <label htmlFor="decision-rationale" className="label">
              Rationale
            </label>
            <textarea
              id="decision-rationale"
              value={rationale}
              onChange={(event) => setRationale(event.target.value)}
              rows={3}
              placeholder="Why this option, and what trade-off was accepted?"
              className="mt-1.5 w-full resize-y rounded-[2px] border border-zinc-300 px-2.5 py-2 text-body outline-none focus:border-blue-500"
            />
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="decision-conditions" className="label">
                Conditions (optional)
              </label>
              <input
                id="decision-conditions"
                value={conditions}
                onChange={(event) => setConditions(event.target.value)}
                className="mt-1.5 w-full rounded-[2px] border border-zinc-300 px-2.5 py-2 text-body outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label htmlFor="decision-review-trigger" className="label">
                Review trigger (optional)
              </label>
              <input
                id="decision-review-trigger"
                value={reviewTrigger}
                onChange={(event) => setReviewTrigger(event.target.value)}
                className="mt-1.5 w-full rounded-[2px] border border-zinc-300 px-2.5 py-2 text-body outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {error ? (
            <p role="alert" className="mt-3 text-secondary font-medium text-red-700">
              {error}
            </p>
          ) : null}

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-[2px] bg-blue-700 px-3 py-2 text-body font-medium text-white hover:bg-blue-800"
            >
              Record decision
            </button>
            {outcome ? (
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="inline-flex items-center justify-center rounded-[2px] border border-zinc-300 px-3 py-2 text-body font-medium text-zinc-700 hover:border-zinc-400"
              >
                Cancel
              </button>
            ) : null}
          </div>
        </form>
      )}
    </section>
  );
}
