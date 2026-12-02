import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BriefSummary } from "@/components/brief-summary";
import { getBriefForProduct } from "@/domain/brief";
import type { DecisionOutcome } from "@/domain/types";

const brief = getBriefForProduct("phone-orbit-2028");

if (!brief) {
  throw new Error("Expected the phone-orbit-2028 brief to exist");
}

describe("BriefSummary", () => {
  it("renders the executive decision essentials", () => {
    render(<BriefSummary brief={brief} />);

    expect(screen.getByText("The ask")).toBeInTheDocument();
    expect(screen.getByText("Recommendation")).toBeInTheDocument();
    expect(screen.getByText("Why now")).toBeInTheDocument();
    expect(screen.getByText("Options at a glance")).toBeInTheDocument();
    expect(screen.getByText("Owners and gates")).toBeInTheDocument();
    expect(screen.getByText("Top risks")).toBeInTheDocument();
  });

  it("marks the print variant as a single page", () => {
    render(<BriefSummary brief={brief} variant="print" />);

    expect(screen.getByText("1 / 1")).toBeInTheDocument();
    expect(screen.queryByText("Requirement ledger")).not.toBeInTheDocument();
  });

  it("shows a recorded decision in screen and print variants", () => {
    const outcome: DecisionOutcome = {
      decisionId: brief.decision.id,
      status: "decided",
      chosenOptionId: "a",
      decidedAt: "2027-02-10",
      decidedBy: "VP, Mobile Hardware",
      rationale: "Approved the removable architecture.",
      acceptedRiskIds: [],
    };

    render(<BriefSummary brief={brief} outcome={outcome} />);
    expect(screen.getByText("Decision recorded")).toBeInTheDocument();
    expect(screen.getByText(/VP, Mobile Hardware, 10 Feb 2027/)).toBeInTheDocument();
  });
});
