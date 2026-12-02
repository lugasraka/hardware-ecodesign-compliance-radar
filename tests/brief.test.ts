import { describe, expect, it } from "vitest";
import { buildBriefMarkdown, getBriefForProduct } from "@/domain/brief";
import { scoreDecision } from "@/domain/engine";
import type { DecisionOutcome } from "@/domain/types";

describe("executive brief", () => {
  const brief = getBriefForProduct("phone-orbit-2028");

  if (!brief) {
    throw new Error("Expected the phone-orbit-2028 brief to exist");
  }

  it("builds a brief for the hero decision", () => {
    expect(brief).not.toBeNull();
    expect(brief?.decision.id).toBe("dec-art11-2028");
    expect(brief?.product.id).toBe("phone-orbit-2028");
  });

  it("recommends the highest weighted option", () => {
    expect(brief?.scoredOptions[0].option.id).toBe("a");
    expect(brief?.ask).toContain("Option A");
  });

  it("contains the EPM decision blocks", () => {
    expect(brief?.whyNow.length).toBeGreaterThanOrEqual(3);
    expect(brief?.owners.length).toBeGreaterThan(0);
    expect(brief?.topRisks.length).toBeGreaterThan(0);
    expect(brief?.markdown).toContain("## The ask");
    expect(brief?.markdown).toContain("## Decision matrix");
    expect(brief?.markdown).toContain("## Recommendation");
    expect(brief?.markdown).toContain("## Owners and gates");
  });

  it("reflects live criteria weights in the markdown", () => {
    const criteria = brief.criteria.map((criterion) =>
      criterion.key === "marketAccess" ? { ...criterion, weight: 0.5 } : criterion,
    );
    const markdown = buildBriefMarkdown({
      ...brief,
      criteria,
      scoredOptions: scoreDecision(brief.decision, criteria),
    });

    expect(markdown).toContain("Market access 50%");
  });

  it("appends a recorded outcome to the markdown", () => {
    const outcome: DecisionOutcome = {
      decisionId: brief.decision.id,
      status: "decided",
      chosenOptionId: "a",
      decidedAt: "2027-02-10",
      decidedBy: "VP, Mobile Hardware",
      rationale: "Approved the removable architecture.",
      acceptedRiskIds: [],
    };
    const markdown = buildBriefMarkdown(brief, outcome, {
      "risk-art11-phone-2028": "Article 11 redesign slips",
    });

    expect(markdown).toContain("## Decision record");
    expect(markdown).toContain("Removable battery with pull-tab adhesive");
    expect(markdown).toContain("Approved the removable architecture.");
    expect(buildBriefMarkdown(brief)).not.toContain("## Decision record");
  });

  it("does not invent a decision for a product without one", () => {
    expect(getBriefForProduct("display-studio-2028")).toBeNull();
  });
});
