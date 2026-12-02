import { z } from "zod";
import type { DecisionOutcome } from "@/domain/types";

export const DECISION_OUTCOMES_KEY = "radar:decision-outcomes:v1";

const EMPTY_OUTCOMES: Record<string, DecisionOutcome> = Object.freeze({});
const listeners = new Set<() => void>();
let cache: Record<string, DecisionOutcome> | null = null;

function emit(next: Record<string, DecisionOutcome>): void {
  cache = next;
  for (const listener of listeners) listener();
}

function onStorage(): void {
  cache = null;
  for (const listener of listeners) listener();
}

/** Stable subscription for useSyncExternalStore. */
export function subscribeToOutcomes(listener: () => void): () => void {
  listeners.add(listener);
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

export function getOutcomesSnapshot(): Record<string, DecisionOutcome> {
  if (cache === null) cache = loadOutcomes();
  return cache;
}

export function getServerOutcomesSnapshot(): Record<string, DecisionOutcome> {
  return EMPTY_OUTCOMES;
}

/** Drops the cached snapshot so the next read re-checks storage. */
export function resetOutcomesCache(): void {
  cache = null;
}

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

const outcomeSchema = z
  .object({
    decisionId: z.string().min(1),
    status: z.enum(["decided", "deferred"]),
    chosenOptionId: z.string().min(1).optional(),
    decidedAt: isoDate,
    decidedBy: z.string().min(1),
    rationale: z.string().min(1),
    acceptedRiskIds: z.array(z.string().min(1)).optional(),
    conditions: z.string().optional(),
    reviewTrigger: z.string().optional(),
    deferredTo: isoDate.optional(),
  })
  .refine(
    (outcome) => outcome.status !== "decided" || Boolean(outcome.chosenOptionId),
    { path: ["chosenOptionId"], message: "A decided outcome needs a chosen option" },
  );

const outcomesSchema = z.record(z.string(), outcomeSchema);

function parseOutcomes(raw: string): Record<string, DecisionOutcome> {
  const parsed = outcomesSchema.safeParse(JSON.parse(raw));
  if (!parsed.success) return {};

  return Object.fromEntries(
    Object.entries(parsed.data).map(([id, value]) => [
      id,
      { ...value, acceptedRiskIds: value.acceptedRiskIds ?? [] },
    ]),
  );
}

/** Loads recorded decisions. Corrupt or unavailable storage is ignored. */
export function loadOutcomes(): Record<string, DecisionOutcome> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(DECISION_OUTCOMES_KEY);
    return raw ? parseOutcomes(raw) : {};
  } catch {
    return {};
  }
}

/** Records one outcome and returns the full updated map. */
export function saveOutcome(outcome: DecisionOutcome): Record<string, DecisionOutcome> {
  if (typeof window === "undefined") return {};
  const outcomes = { ...loadOutcomes(), [outcome.decisionId]: outcome };
  try {
    window.localStorage.setItem(DECISION_OUTCOMES_KEY, JSON.stringify(outcomes));
  } catch {
    // Storage can be unavailable in private mode; keep the in-memory update.
  }
  emit(outcomes);
  return outcomes;
}

/** Removes one outcome and returns the full updated map. */
export function clearOutcome(decisionId: string): Record<string, DecisionOutcome> {
  if (typeof window === "undefined") return {};
  const outcomes = loadOutcomes();
  delete outcomes[decisionId];
  try {
    if (Object.keys(outcomes).length === 0) {
      window.localStorage.removeItem(DECISION_OUTCOMES_KEY);
    } else {
      window.localStorage.setItem(DECISION_OUTCOMES_KEY, JSON.stringify(outcomes));
    }
  } catch {
    // Storage can be unavailable in private mode; keep the in-memory update.
  }
  emit(outcomes);
  return outcomes;
}
