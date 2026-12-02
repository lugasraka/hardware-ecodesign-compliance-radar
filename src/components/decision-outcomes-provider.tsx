"use client";

import { createContext, useCallback, useContext, useSyncExternalStore } from "react";
import type { DecisionOutcomeMap } from "@/domain/decision-outcomes";
import type { DecisionOutcome } from "@/domain/types";
import {
  clearOutcome as clearStoredOutcome,
  getOutcomesSnapshot,
  getServerOutcomesSnapshot,
  saveOutcome as saveStoredOutcome,
  subscribeToOutcomes,
} from "@/lib/decision-store";

interface DecisionOutcomesContextValue {
  outcomes: DecisionOutcomeMap;
  recordOutcome: (outcome: DecisionOutcome) => void;
  clearOutcome: (decisionId: string) => void;
}

const DecisionOutcomesContext = createContext<DecisionOutcomesContextValue | null>(null);

export function DecisionOutcomesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const outcomes = useSyncExternalStore(
    subscribeToOutcomes,
    getOutcomesSnapshot,
    getServerOutcomesSnapshot,
  );

  const recordOutcome = useCallback((outcome: DecisionOutcome) => {
    saveStoredOutcome(outcome);
  }, []);

  const clearOutcome = useCallback((decisionId: string) => {
    clearStoredOutcome(decisionId);
  }, []);

  return (
    <DecisionOutcomesContext.Provider value={{ outcomes, recordOutcome, clearOutcome }}>
      {children}
    </DecisionOutcomesContext.Provider>
  );
}

export function useDecisionOutcomes(): DecisionOutcomesContextValue {
  const context = useContext(DecisionOutcomesContext);
  if (!context) {
    throw new Error("useDecisionOutcomes must be used inside DecisionOutcomesProvider");
  }
  return context;
}
