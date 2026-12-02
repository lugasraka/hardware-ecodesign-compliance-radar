# Implementation plan: decision loop and live scoring

**Status: completed.** All four delivery slices (0–3) are implemented and `npm run check` is green. Last verified: 2026-12-02.

## 1. Executive summary

The app used to *frame* decisions but never *close* them: decisions were hard-coded `pending`, the brief stopped at a recommendation, and nothing recorded the choice. This work adds decision capture, live scoring, and outcome reflection across the app. It was delivered as thin, independently testable slices so a usable minimum decision loop shipped before the heavier scoring work.

**Effort scale (one engineer familiar with the codebase):** S ≤ 1 day · M = 2–3 days · L = 4–5 days. Estimates were rough ranges, not commitments.

## 2. Problem, value hypothesis, and success measures

### Problem

A compliance lead could see a blocker, open a brief, and read a recommendation — but could not record the decision, its rationale, or the accepted risk where the analysis lives. The portfolio also kept counting decided items as due, so the tool could not answer "what still needs a decision?"

### Value hypothesis (Jobs-to-be-Done)

*When I am preparing an NPI gate review, I need to capture the decision and its rationale next to the evidence and options, so the program can act now and we can explain the choice later.*

- **User value:** one place from analysis → decision → follow-up; defensible rationale; visible risk acceptance.
- **Product/demo value:** the workbench demonstrates an end-to-end decision loop rather than a diagnosis-only tool.

### Success measures (prototype-validated, no telemetry)

| Measure | Target | How to observe | Status |
|---|---|---|---|
| Hero decision can be recorded end-to-end | 100% of walkthroughs | Guided demo: brief → record → reload → outcome persists | Verified by `decision-capture.test.tsx` and store round-trip test |
| Recorded decisions carry rationale + risk acceptance | 100% | Form validation + inspection of stored record | Verified; risk acceptance enforced for confidence ≤ 2 |
| "Decisions due" excludes recorded decisions | 100% correctness | Portfolio count before/after recording | Verified by `decision-list.test.tsx` (count and queue) |
| Time from brief open to recorded decision | < 2 minutes in a task test | Short usability session | Not yet run — manual session pending |
| Weight change visibly changes ranking | Always | Manual check of matrix + copy/print output | Verified by `decision-matrix.test.tsx` and brief markdown test |

Note: local-only state means real adoption cannot be instrumented. These remain prototype acceptance measures, not production KPIs.

## 3. Prioritization

This section is retained as the planning record. The delivery followed the recommended sequence exactly: 0 → 1 → 2 → 3, with verification continuous.

### 3.1 Impact / effort matrix

| | Low effort | Medium / high effort |
|---|---|---|
| **High impact** | Slice 0 Foundation (enabler), Slice 1 Capture, Slice 4 Verification (risk reduction) | Slice 2 Live scoring, Slice 3 Portfolio reflection |
| **Lower impact** | Actuals columns (cheap credibility win) | Export / sensitivity line — defer |

Rule: take the high-impact/low-effort quadrants first; plan the high-impact/higher-effort work; defer the differentiators.

### 3.2 RICE (relative scoring)

Definitions: Reach = share of decision reviews touched per cycle (10 = every decision review, 8 = most portfolio/product sessions, 3 = occasional); Impact = 3 high / 2 medium / 1 low; Confidence = certainty in impact and estimate; Effort = engineer-days. Score = (R × I × C) / E. Enablers and gates are shown with inherited impact and are not ranked as features.

| Capability | R | I | C | E | Score | Rank |
|---|---:|---:|---:|---:|---:|---:|
| Slice 0 — Foundation (inherited) | 10 | 3 | 0.95 | 1.5 | 19.0 | 1 (dependency) |
| Slice 1 — Decision capture + risk acceptance | 10 | 3 | 0.90 | 2 | 13.5 | 2 |
| Slice 4 — Verification (risk reduction) | 10 | 1.5 | 1.00 | 1.5 | 10.0 | Gate |
| Slice 3 — Portfolio reflection + decision log | 8 | 2 | 0.90 | 2 | 7.2 | 3 |
| Actuals columns + "score with actuals" | 10 | 1 | 0.70 | 1 | 7.0 | 4 |
| Live weight sliders + re-ranking | 10 | 2 | 0.85 | 3 | 5.7 | 5 |
| Export / sensitivity line (optional) | 3 | 1 | 0.60 | 2 | 0.9 | Defer |

Interpretation: RICE strongly favored capture. Actuals beat sliders on score, but both shared the same matrix refactor, so they shipped together in Slice 2; the component extraction was paid once.

### 3.3 MoSCoW

- **Must (delivered):** versioned local state + provider (S0); record chosen option, rationale, risk acceptance (S1); accurate "Decisions due" count + compact decision log (S3); `npm run check` green (S4); no LLM/auth/DB.
- **Should (delivered):** live weight sliders + re-ranking and print/copy parity (S2); editable/clearable outcomes (S1).
- **Could (delivered):** actuals columns and opt-in "score with actuals" (S2); rank-change indicator. Deferred outcome status in UI was not built.
- **Won't (this release):** `/decisions/` route, JSON export/import, sensitivity line, approval workflow, notifications, live integrations.

### 3.4 Kano

| Category | Items | Implication |
|---|---|---|
| Must-be | Record decision, rationale, explicit risk acceptance, correct due counts | Absence makes the workbench feel unfinished |
| One-dimensional | Weight sliders, actuals columns, print/copy parity | More capability → more satisfaction |
| Attractive | Decision log export, sensitivity insight, shareable scenario | Delight for later, not gating |
| Indifferent | Extra criteria beyond the five, visual polish | Not spent on here |
| Reverse | Forced approvals/roles, blocking a decision before consensus | Avoided in the prototype |

### 3.5 Sequence (as executed)

```
Slice 0 (foundation) → Slice 1 (minimum decision loop / MVP)
                     → Slice 2 (live scoring) → Slice 3 (portfolio reflection)
                     ↘ Slice 4 (verification, continuous across all slices)
```

## 4. Delivery slices — delivered

### Slice 0 — Foundation (enabler) — DONE

- **Value:** none directly visible; unlocked every later slice and kept the static build safe.
- **Effort:** S–M (~1–2 days). **Impact:** high leverage (inherited). **Dependencies:** none.
- **Delivered:**
  - `src/domain/types.ts` — `DecisionOutcome` (decisionId, status, optional chosenOptionId, decidedAt, decidedBy, rationale, acceptedRiskIds, conditions, reviewTrigger, optional deferredTo). `chosenOptionId` is optional so deferred outcomes are representable; the store requires it for `decided`.
  - `src/domain/decision-outcomes.ts` (new) — `getOutcomeForDecision`, `getOutcomeForProduct`, `resolveDecisionStatus`, `isDecisionPending`, `getChosenOptionLabel`, `buildOutcomeMarkdown`.
  - `src/lib/decision-store.ts` (new) — Zod schema, `loadOutcomes` / `saveOutcome` / `clearOutcome` under `radar:decision-outcomes:v1`, SSR guard, malformed data ignored, `useSyncExternalStore` subscription and a `resetOutcomesCache()` test helper.
  - `src/components/decision-outcomes-provider.tsx` (new) — client context exposing `outcomes`, `recordOutcome`, `clearOutcome`.
  - `src/app/layout.tsx` — app wrapped with the provider.
- **Acceptance:** app built and rendered unchanged; no UI behavior yet.

### Slice 1 — Minimum decision loop (MVP) — DONE

- **Value:** the brief can close a decision, with rationale and explicit risk acceptance. Highest user value.
- **Effort:** M (~2 days). **Impact:** high. **Dependencies:** Slice 0.
- **Delivered:**
  - `src/components/decision-capture.tsx` (new) — option picker pre-filled from top-ranked, decidedBy/date/rationale, risk-acceptance gate for options with confidence ≤ 2, conditions/review trigger, recorded state with Edit/Clear, controls `no-print`.
  - `src/components/brief-view.tsx` — client component holding `outcome` state (later also criteria).
  - `src/domain/brief.ts` — exported `buildMarkdown` with optional outcome/risk titles and added `buildBriefMarkdown(brief, outcome, riskTitles)` wrapper.
  - `src/components/brief-full.tsx` / `brief-summary.tsx` — recorded outcome shown on screen and in print/copy; header status reflects the outcome.
- **Acceptance:** submit persists and survives reload; clear removes it; print/copy include the record; weak-option choice requires risk acceptance.

### Slice 2 — Live scoring — DONE

- **Value:** the weighted matrix became a decision instrument; previously unused cost/schedule/mass data is now visible.
- **Effort:** M (~2–3 days). **Impact:** medium-high. **Dependencies:** Slice 0; shared `BriefView` state with Slice 1.
- **Delivered:**
  - `src/components/decision-matrix.tsx` (new) — extracted from `brief-full.tsx`; five weight sliders, reset to defaults, live `scoreDecision()` re-ranking, `costUsd` / `scheduleWeeks` / `massGrams` columns, opt-in "score with actuals" (default off), rank-change indicator ("was #n"), controls `no-print`.
  - `src/domain/scoring.ts` — `applyActualScores()` maps the lowest cost and shortest schedule to 5 and scales the rest to 1–5; other criteria untouched.
  - `src/components/brief-view.tsx` — holds `criteria` and `useActuals`; computes one `effectiveBrief` shared by full brief, summary (screen/print), matrix, and markdown so recommendation, weights, and copy/print agree.
  - `src/components/brief-full.tsx` — now takes a `matrix` slot instead of rendering a static table.
- **Acceptance:** changing a weight re-ranks options and updates the recommendation highlight; reset restores defaults; copy/print match the screen; default recommendations unchanged until the actuals toggle is enabled.

### Slice 3 — Portfolio reflection — DONE

- **Value:** portfolio and product views reflect what was actually decided; accurate "Decisions due" and a visible decision log.
- **Effort:** M (~2 days). **Impact:** high for portfolio-level decisions. **Dependencies:** Slice 1.
- **Delivered:**
  - `src/app/page.tsx` — client component; excludes recorded decisions from the due KPI, header description, and pending badge; adds a "Decision log" panel.
  - `src/components/decision-list.tsx` — client, context-aware `DecisionList`; new exported `DecisionLog` with a "Recorded" badge and empty state.
  - `src/components/product-workspace.tsx` — panel switches to "Decision recorded" with chosen option, decider, date, rationale, conditions, and review trigger; "Open brief" stays available for recorded decisions.
- **Acceptance:** after recording, the portfolio no longer counts the decision as due, the log lists it, and the product summary shows the outcome.

### Slice 4 — Verification (continuous) — DONE

- **Value:** protected trust in the deterministic core; no user-visible feature.
- **Effort:** S–M (~1–2 days, spread across slices). **Impact:** high as a quality gate.
- **Delivered tests:**
  - `tests/decision-outcomes.test.ts` — store round-trip, status derivation, lookups, markdown section, invalid-data rejection.
  - `tests/decision-capture.test.tsx` — submit/edit/clear, risk gating.
  - `tests/decision-matrix.test.tsx` — slider re-ranking, reset, actuals mode.
  - `tests/decision-list.test.tsx` — due queue, decision log, portfolio due count.
  - `tests/product-workspace.test.tsx` — panel switches to recorded outcome.
  - Extended `tests/scoring.test.ts`, `tests/brief.test.ts`, `tests/brief-summary.test.tsx`.
- **Acceptance:** full check chain green.

## 5. Decisions taken

| Decision | Outcome | Notes |
|---|---|---|
| Persistence | `localStorage`, versioned (`radar:decision-outcomes:v1`) and labelled "saved in this browser" | Accepted; repo/PR-backed outcomes would need a different state layer |
| "Score with actuals" default | Off | Hero recommendation stays Option A under default weights; verified by test |
| Deferred outcome UI | Not built | Data model supports `status: "deferred"` and `deferredTo`; the form records only `decided` |
| Export / sensitivity line | Out of scope | Low RICE score; retained as follow-on |

## 6. Implementation notes and deviations

- **Store hydration:** the plan called for hydrating in `useEffect`; ESLint's `react-hooks/set-state-in-effect` rule rejected synchronous `setState` in an effect. Replaced with `useSyncExternalStore` backed by the store module — no effect, no hydration mismatch, updates propagate to consumers.
- **Actuals helper location:** the normalization logic lives in `src/domain/scoring.ts` as `applyActualScores()` (the plan placed it in tests); it is pure and testable there.
- **Markdown wrapper:** added `buildBriefMarkdown(brief, outcome, riskTitles)` so `BriefView` can rebuild copy/print output from the same `effectiveBrief` that drives the UI.
- **Decision log:** delivered as an exported `DecisionLog` component on the portfolio page rather than a separate route.
- **Risk acceptance candidates:** `brief.topRisks` (top three for the product); threshold is `option.scores.confidence <= 2`.
- **Test harness:** `next/navigation`'s `useRouter` is mocked in component tests (used by `TourProvider` and `ProductWorkspace`), and store writes on mounted components are wrapped in `act()`.

## 7. Verification results

`npm run check` — green, no warnings:

- **Typecheck:** `next typegen` + `tsc --noEmit` passed.
- **Lint:** ESLint passed with zero warnings.
- **Tests:** 103 tests in 19 files passed (up from 83 before this work; includes the guided-tour tests added afterwards).
- **Data validation:** 13 instruments, 36 clauses, 8 products, 281 assessments, 10 risks, 4 decisions, 5 watch items, 2 data releases.
- **Build:** static export succeeded; 22 routes prerendered.

Guardrails held: static export intact, no database/API keys/auth/notifications/LLM in the compliance path, domain layer free of React/Next imports, curated decision data unchanged (outcomes are an overlay), machine-managed watch files untouched.

## 8. Remaining follow-ons (not in this release)

- A `/decisions/` route listing every recorded outcome across the portfolio.
- JSON export/import so records can move between browsers or be attached to a review.
- A "what would change the ranking" sensitivity line computed by single-criterion perturbation.
- Deferred-outcome UI (the data model already supports it).
- Manual usability session for the <2-minute decision task measure.

## 9. Post-completion: guided tour refresh

The tour was not part of the original slice plan. It has since been updated so users are guided through the new flow:

- `src/components/tour-provider.tsx` — nine steps instead of five, adding "Tune the decision", "Record the decision", "See it in the portfolio", and "Product view follows". Each step can declare an `anchor`.
- `TourBar` scrolls the anchored element into view and applies a `data-tour-active` highlight ring (styled in `globals.css`), with a bounded retry while the target renders and `prefers-reduced-motion` respected. Arrow keys and Escape navigate/exit, except while typing in a form field.
- `StartTourButton` accepts optional `step` and `label`, enabling in-context entry points beside the scoring matrix, the capture panel, and the decision-log empty state.
- `Panel` forwards a `tour` prop to `data-tour`, so portfolio, product, and brief panels are anchorable without wrapper elements.
- `tests/tour-provider.test.tsx` covers step content, next/back/skip, contextual launch, anchor highlighting, and keyboard navigation.
- Copy in `README.md` and `docs/description-writeup.md` no longer calls it a three-minute tour.

## Appendix — mapping from the original plan

| Original phase | New slice | Status |
|---|---|---|
| Phase 1 — Domain and state foundation | Slice 0 | Delivered |
| Phase 2 — Decision capture | Slice 1 | Delivered |
| Phase 2 — Live scoring and actuals | Slice 2 | Delivered |
| Phase 3 — Reflect outcomes across the app | Slice 3 | Delivered |
| Phase 4 — Verification | Slice 4 (continuous) | Delivered |
| Optional follow-on | Out of scope for this release | See section 8 |
