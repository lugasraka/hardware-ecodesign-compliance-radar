import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { DecisionCapture } from "@/components/decision-capture";
import {
  DecisionOutcomesProvider,
  useDecisionOutcomes,
} from "@/components/decision-outcomes-provider";
import { getBriefForProduct } from "@/domain/brief";
import { getOutcomeForDecision } from "@/domain/decision-outcomes";
import {
  DECISION_OUTCOMES_KEY,
  loadOutcomes,
  resetOutcomesCache,
} from "@/lib/decision-store";

function loadBrief() {
  const value = getBriefForProduct("phone-orbit-2028");
  if (!value) {
    throw new Error("Expected the phone-orbit-2028 brief to exist");
  }
  return value;
}

const brief = loadBrief();

function Harness() {
  const { outcomes } = useDecisionOutcomes();
  const outcome = getOutcomeForDecision(outcomes, brief.decision.id);
  return <DecisionCapture brief={brief} outcome={outcome} />;
}

function renderCapture() {
  return render(
    <DecisionOutcomesProvider>
      <Harness />
    </DecisionOutcomesProvider>,
  );
}

beforeEach(() => {
  window.localStorage.clear();
  resetOutcomesCache();
});

describe("DecisionCapture", () => {
  it("records the default recommended option with a rationale", () => {
    renderCapture();

    fireEvent.change(screen.getByLabelText("Rationale"), {
      target: { value: "Lock the removable battery at EVT." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Record decision" }));

    expect(screen.getByText(/saved in this browser/)).toBeInTheDocument();
    expect(loadOutcomes()[brief.decision.id]).toMatchObject({
      status: "decided",
      chosenOptionId: "a",
      rationale: "Lock the removable battery at EVT.",
    });
    expect(window.localStorage.getItem(DECISION_OUTCOMES_KEY)).not.toBeNull();
  });

  it("requires accepted risk for a low-confidence option", () => {
    renderCapture();

    fireEvent.click(screen.getByLabelText(/Professional-only wearable derogation/));
    fireEvent.change(screen.getByLabelText("Rationale"), {
      target: { value: "Accept the legal risk to protect the design." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Record decision" }));

    expect(
      screen.getByText("Choose at least one accepted risk for a low-confidence option."),
    ).toBeInTheDocument();
    expect(loadOutcomes()[brief.decision.id]).toBeUndefined();

    fireEvent.click(screen.getByLabelText(brief.topRisks[0].title));
    fireEvent.click(screen.getByRole("button", { name: "Record decision" }));

    expect(loadOutcomes()[brief.decision.id]).toMatchObject({
      chosenOptionId: "b",
      acceptedRiskIds: [brief.topRisks[0].id],
    });
  });

  it("clears a recorded decision and returns to the form", () => {
    renderCapture();

    fireEvent.change(screen.getByLabelText("Rationale"), {
      target: { value: "Approve Option A." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Record decision" }));
    fireEvent.click(screen.getByRole("button", { name: "Clear record" }));

    expect(loadOutcomes()).toEqual({});
    expect(
      screen.getByRole("button", { name: "Record decision" }),
    ).toBeInTheDocument();
  });
});
