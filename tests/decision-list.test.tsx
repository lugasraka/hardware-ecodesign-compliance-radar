import { act, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: () => {} }),
}));

import PortfolioPage from "@/app/(workbench)/portfolio/page";
import { DecisionList, DecisionLog } from "@/components/decision-list";
import { DecisionOutcomesProvider } from "@/components/decision-outcomes-provider";
import { TourProvider } from "@/components/tour-provider";
import { clauses } from "@/data/clauses";
import { decisions } from "@/data/decisions";
import { instruments } from "@/data/instruments";
import { products } from "@/data/products";
import { DEMO_AS_OF, getPortfolioSummary } from "@/domain/engine";
import type { DecisionOutcome } from "@/domain/types";
import { loadOutcomes, resetOutcomesCache, saveOutcome } from "@/lib/decision-store";

const summaries = getPortfolioSummary(products, clauses, instruments, DEMO_AS_OF);
const hero = decisions[0];
const outcome: DecisionOutcome = {
  decisionId: hero.id,
  status: "decided",
  chosenOptionId: "a",
  decidedAt: "2027-01-10",
  decidedBy: "VP, Mobile Hardware",
  rationale: "Locked the removable architecture at EVT.",
  acceptedRiskIds: [],
};

function Providers({ children }: { children: React.ReactNode }) {
  return (
    <DecisionOutcomesProvider>
      <TourProvider>{children}</TourProvider>
    </DecisionOutcomesProvider>
  );
}

beforeEach(() => {
  window.localStorage.clear();
  resetOutcomesCache();
});

describe("decision queue and log", () => {
  it("shows an empty log before any decision is recorded", () => {
    render(
      <Providers>
        <div data-testid="due">
          <DecisionList decisions={decisions} summaries={summaries} />
        </div>
        <div data-testid="log">
          <DecisionLog decisions={decisions} summaries={summaries} />
        </div>
      </Providers>,
    );

    expect(within(screen.getByTestId("due")).getByText(hero.title)).toBeInTheDocument();
    expect(
      within(screen.getByTestId("log")).getByText(/No decisions recorded yet/),
    ).toBeInTheDocument();
  });

  it("moves a recorded decision from due to the decision log", () => {
    saveOutcome(outcome);
    render(
      <Providers>
        <div data-testid="due">
          <DecisionList decisions={decisions} summaries={summaries} />
        </div>
        <div data-testid="log">
          <DecisionLog decisions={decisions} summaries={summaries} />
        </div>
      </Providers>,
    );

    expect(
      within(screen.getByTestId("due")).queryByText(hero.title),
    ).not.toBeInTheDocument();
    const log = screen.getByTestId("log");
    expect(within(log).getByText(hero.title)).toBeInTheDocument();
    expect(
      within(log).getByText(/Removable battery with pull-tab adhesive/),
    ).toBeInTheDocument();
    expect(loadOutcomes()[hero.id]).toEqual(outcome);
  });

  it("recomputes the portfolio decisions-due count after a decision is recorded", () => {
    render(
      <Providers>
        <PortfolioPage />
      </Providers>,
    );

    expect(
      screen.getByText(/2 executive decisions are due in the next 90 days/),
    ).toBeInTheDocument();
    act(() => {
      saveOutcome(outcome);
    });
    expect(
      screen.getByText(/1 executive decisions are due in the next 90 days/),
    ).toBeInTheDocument();
  });
});
