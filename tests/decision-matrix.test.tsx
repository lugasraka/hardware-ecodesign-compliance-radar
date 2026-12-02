import { fireEvent, render, screen, within } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { DecisionMatrix } from "@/components/decision-matrix";
import { getBriefForProduct } from "@/domain/brief";
import { scoreDecision } from "@/domain/engine";
import { applyActualScores } from "@/domain/scoring";
import type { DecisionCriterion } from "@/domain/types";

function loadBrief() {
  const value = getBriefForProduct("phone-orbit-2028");
  if (!value) throw new Error("Expected the hero brief to exist");
  return value;
}

function Harness() {
  const source = loadBrief();
  const [criteria, setCriteria] = useState<DecisionCriterion[]>(source.criteria);
  const [useActuals, setUseActuals] = useState(false);
  const decision = useActuals ? applyActualScores(source.decision) : source.decision;
  const scoredOptions = scoreDecision(decision, criteria);
  const brief = { ...source, decision, criteria, scoredOptions };
  const defaultRanks = new Map(
    scoreDecision(source.decision, source.criteria).map((scored, index) => [
      scored.option.id,
      index + 1,
    ]),
  );

  return (
    <DecisionMatrix
      brief={brief}
      defaultCriteria={source.criteria}
      onCriteriaChange={setCriteria}
      useActuals={useActuals}
      onUseActualsChange={setUseActuals}
      defaultRanks={defaultRanks}
    />
  );
}

function optionRow(pattern: RegExp) {
  const row = screen.getByText(pattern).closest("tr");
  if (!row) throw new Error("Expected an option row");
  return row;
}

describe("DecisionMatrix", () => {
  it("recommends the top-ranked option by default", () => {
    render(<Harness />);
    expect(
      within(optionRow(/Removable battery with pull-tab adhesive/)).getByText(
        "Recommended",
      ),
    ).toBeInTheDocument();
  });

  it("re-ranks options when a weight changes", () => {
    render(<Harness />);
    fireEvent.change(screen.getByLabelText("Market access weight"), {
      target: { value: "0" },
    });

    expect(screen.getByText("0%")).toBeInTheDocument();
    expect(
      within(optionRow(/Professional-only wearable derogation/)).getByText(
        "Recommended",
      ),
    ).toBeInTheDocument();
  });

  it("resets weights and actuals to defaults", () => {
    render(<Harness />);
    fireEvent.change(screen.getByLabelText("Market access weight"), {
      target: { value: "0" },
    });
    fireEvent.click(screen.getByLabelText(/Score cost and schedule from actuals/));
    fireEvent.click(screen.getByRole("button", { name: "Reset to defaults" }));

    expect(screen.getByText("35%")).toBeInTheDocument();
    expect(
      within(optionRow(/Removable battery with pull-tab adhesive/)).getByText(
        "Recommended",
      ),
    ).toBeInTheDocument();
  });

  it("switches cost and schedule scores to actuals without changing the recommendation", () => {
    render(<Harness />);
    fireEvent.click(screen.getByLabelText(/Score cost and schedule from actuals/));

    expect(screen.getByText("Actuals-based cost and schedule")).toBeInTheDocument();
    const row = optionRow(/Removable battery with pull-tab adhesive/);
    expect(within(row).getByText("1")).toBeInTheDocument();
    expect(within(row).getByText("4.2")).toBeInTheDocument();
    expect(
      within(row).getByText("Recommended"),
    ).toBeInTheDocument();
  });
});
