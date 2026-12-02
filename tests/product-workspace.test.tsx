import { act, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: () => {} }),
}));

import { DecisionOutcomesProvider } from "@/components/decision-outcomes-provider";
import { ProductWorkspace } from "@/components/product-workspace";
import { clauses } from "@/data/clauses";
import { decisions } from "@/data/decisions";
import { instruments } from "@/data/instruments";
import { milestones } from "@/data/milestones";
import { products } from "@/data/products";
import { risks } from "@/data/risks";
import type { DecisionOutcome } from "@/domain/types";
import { resetOutcomesCache, saveOutcome } from "@/lib/decision-store";

const hero = products.find((product) => product.id === "phone-orbit-2028")!;
const outcome: DecisionOutcome = {
  decisionId: "dec-art11-2028",
  status: "decided",
  chosenOptionId: "a",
  decidedAt: "2027-01-10",
  decidedBy: "VP, Mobile Hardware",
  rationale: "Locked the removable architecture at EVT.",
  acceptedRiskIds: [],
};

beforeEach(() => {
  window.localStorage.clear();
  resetOutcomesCache();
});

describe("ProductWorkspace decision panel", () => {
  it("switches from the open recommendation to the recorded outcome", () => {
    render(
      <DecisionOutcomesProvider>
        <ProductWorkspace
          product={hero}
          clauses={clauses}
          instruments={instruments}
          risks={risks}
          decisions={decisions}
          milestones={milestones}
        />
      </DecisionOutcomesProvider>,
    );

    expect(screen.getByText("Next decision")).toBeInTheDocument();
    act(() => {
      saveOutcome(outcome);
    });

    expect(screen.getByText("Decision recorded")).toBeInTheDocument();
    expect(screen.getByText(outcome.rationale)).toBeInTheDocument();
    expect(screen.getByText(/Removable battery with pull-tab adhesive/)).toBeInTheDocument();
  });
});
