import { formatDate } from "@/lib/date";
import type { Decision, DecisionOutcome } from "./types";

export type DecisionOutcomeMap = Record<string, DecisionOutcome>;

export function getOutcomeForDecision(
  outcomes: DecisionOutcomeMap,
  decisionId: string,
): DecisionOutcome | undefined {
  return outcomes[decisionId];
}

export function getOutcomeForProduct(
  outcomes: DecisionOutcomeMap,
  decisions: Decision[],
  productId: string,
): DecisionOutcome | undefined {
  for (const decision of decisions) {
    const outcome = outcomes[decision.id];
    if (decision.productId === productId && outcome) return outcome;
  }
  return undefined;
}

export function resolveDecisionStatus(
  decision: Decision,
  outcome: DecisionOutcome | undefined,
): Decision["status"] {
  return outcome?.status ?? decision.status;
}

export function isDecisionPending(
  decision: Decision,
  outcome: DecisionOutcome | undefined,
): boolean {
  return resolveDecisionStatus(decision, outcome) === "pending";
}

export function getChosenOptionLabel(
  decision: Decision,
  outcome: DecisionOutcome | undefined,
): string {
  if (!outcome?.chosenOptionId) return "Not recorded";
  const chosen = decision.options.find(
    (option) => option.id === outcome.chosenOptionId,
  );
  return chosen?.label ?? outcome.chosenOptionId;
}

export function buildOutcomeMarkdown(
  decision: Decision,
  outcome: DecisionOutcome,
  riskTitles: Record<string, string> = {},
): string {
  const lines = [
    "## Decision record",
    "",
    `- Status: ${outcome.status}`,
  ];

  if (outcome.status === "decided") {
    lines.push(`- Chosen option: ${getChosenOptionLabel(decision, outcome)}`);
  } else if (outcome.deferredTo) {
    lines.push(`- Deferred until: ${formatDate(outcome.deferredTo)}`);
  }

  lines.push(
    `- Decided by: ${outcome.decidedBy}`,
    `- Decided on: ${formatDate(outcome.decidedAt)}`,
    `- Rationale: ${outcome.rationale}`,
  );

  if (outcome.acceptedRiskIds.length > 0) {
    const labels = outcome.acceptedRiskIds.map((id) => riskTitles[id] ?? id);
    lines.push(`- Accepted risks: ${labels.join("; ")}`);
  }
  if (outcome.conditions) lines.push(`- Conditions: ${outcome.conditions}`);
  if (outcome.reviewTrigger) lines.push(`- Review trigger: ${outcome.reviewTrigger}`);

  return lines.join("\n");
}
