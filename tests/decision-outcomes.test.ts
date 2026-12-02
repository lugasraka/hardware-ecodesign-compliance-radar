import { beforeEach, describe, expect, it } from "vitest";
import { decisions } from "@/data/decisions";
import {
  buildOutcomeMarkdown,
  getOutcomeForDecision,
  getOutcomeForProduct,
  isDecisionPending,
  resolveDecisionStatus,
} from "@/domain/decision-outcomes";
import type { DecisionOutcome } from "@/domain/types";
import {
  clearOutcome,
  DECISION_OUTCOMES_KEY,
  loadOutcomes,
  saveOutcome,
} from "@/lib/decision-store";

const decision = decisions[0];

const outcome: DecisionOutcome = {
  decisionId: decision.id,
  status: "decided",
  chosenOptionId: "a",
  decidedAt: "2027-02-10",
  decidedBy: "VP, Mobile Hardware",
  rationale: "Approved the removable-battery architecture at EVT.",
  acceptedRiskIds: ["risk-gasket"],
  conditions: "Validate the IP68 gasket at 1,000 cycles.",
  reviewTrigger: "If pull-tab reliability fails.",
};

beforeEach(() => {
  window.localStorage.clear();
});

describe("decision outcome helpers", () => {
  it("resolves status from the outcome when one exists", () => {
    expect(resolveDecisionStatus(decision, undefined)).toBe("pending");
    expect(resolveDecisionStatus(decision, outcome)).toBe("decided");
  });

  it("treats a recorded decision as no longer pending", () => {
    expect(isDecisionPending(decision, undefined)).toBe(true);
    expect(isDecisionPending(decision, outcome)).toBe(false);
  });

  it("finds outcomes by decision and by product", () => {
    const outcomes = { [decision.id]: outcome };
    expect(getOutcomeForDecision(outcomes, decision.id)).toBe(outcome);
    expect(getOutcomeForProduct(outcomes, decisions, decision.productId)).toBe(outcome);
    expect(getOutcomeForProduct(outcomes, decisions, "unknown-product")).toBeUndefined();
  });

  it("builds a markdown section with the chosen option and rationale", () => {
    const markdown = buildOutcomeMarkdown(decision, outcome, {
      "risk-gasket": "IP68 gasket validation",
    });
    expect(markdown).toContain("## Decision record");
    expect(markdown).toContain("Removable battery with pull-tab adhesive");
    expect(markdown).toContain("10 Feb 2027");
    expect(markdown).toContain(outcome.rationale);
    expect(markdown).toContain("IP68 gasket validation");
    expect(markdown).toContain(outcome.reviewTrigger);
  });
});

describe("decision outcome store", () => {
  it("round-trips a recorded outcome", () => {
    saveOutcome(outcome);
    expect(loadOutcomes()[decision.id]).toEqual(outcome);
  });

  it("removes an outcome and the storage key when the last one is cleared", () => {
    saveOutcome(outcome);
    clearOutcome(decision.id);
    expect(loadOutcomes()).toEqual({});
    expect(window.localStorage.getItem(DECISION_OUTCOMES_KEY)).toBeNull();
  });

  it("ignores malformed stored data", () => {
    window.localStorage.setItem(DECISION_OUTCOMES_KEY, "{not json");
    expect(loadOutcomes()).toEqual({});
  });

  it("ignores records that fail validation", () => {
    window.localStorage.setItem(
      DECISION_OUTCOMES_KEY,
      JSON.stringify({
        [decision.id]: { ...outcome, decidedBy: "" },
      }),
    );
    expect(loadOutcomes()).toEqual({});
  });

  it("requires a chosen option for a decided outcome", () => {
    window.localStorage.setItem(
      DECISION_OUTCOMES_KEY,
      JSON.stringify({
        [decision.id]: { ...outcome, chosenOptionId: undefined },
      }),
    );
    expect(loadOutcomes()).toEqual({});
  });
});
