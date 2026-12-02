# Implementation plan: UX and readability refinement

Status: completed. Scope: full design-system pass across every page and component. Last verified: 2026-12-02.

## 1. Executive summary

Users report that the app reads too small and feels cramped. A baseline audit confirms this: most prose is 12–13px, labels are 10px, and 57 text elements use `text-zinc-400`, which falls below WCAG AA contrast on white. This plan establishes a documented type and interaction scale, applies it everywhere, and fixes contrast, focus visibility, and touch targets. The compact one-page A4 print brief is explicitly preserved.

**Effort scale (one engineer familiar with the codebase):** S ≤ 1 day · M = 2–3 days · L = 4–5 days. Estimates are rough ranges, not commitments.

## 2. Baseline audit

| Observation | Count / value | Why it matters |
|---|---:|---|
| `text-[12px]` | 182 uses | Dominant body/table size; too small for sustained reading |
| `text-[13px]` | 132 uses | Primary UI text; below the 14px comfortable default |
| `text-[11px]` | 109 uses | Secondary text; often carries real information |
| `text-[10px]` | 45 uses | Labels and microcopy |
| `text-zinc-400` | 57 uses | ~2.5:1 contrast on white; fails AA for informational text |
| `leading-4` | 64 uses | 16px line height, frequently paired with 12px text |
| `leading-5` | 64 uses | 20px line height, frequently paired with 13px text |

The app already has a `label` class (10px, 0.12em tracking) and `card`/`hairline` primitives in `globals.css`, so there is a natural home for a shared scale.

## 3. Goals and principles

- **Read first.** Default body text at 14px, secondary at 13px; no informational text below 11px on screen.
- **One scale, not one-off values.** Replace arbitrary `text-[Npx]` utilities with semantic tokens from `@theme`.
- **Contrast and focus are non-negotiable.** Informational text meets WCAG AA; keyboard focus is visible everywhere.
- **Print stays compact.** The 7–8pt one-page A4 brief is intentional and must remain one page.
- **Static, dependency-free.** No new UI kit or font package; keep Next.js, Tailwind, and Geist as-is.

## 4. Type and interaction scale

Define in `src/app/globals.css` under `@theme inline`:

| Token | Size / line height | Replaces |
|---|---|---|
| `--text-eyebrow` | 11px / 14px | 10px labels, 0.12em → 0.08em tracking |
| `--text-caption` | 12px / 16px | 11px secondary text and metadata |
| `--text-secondary` | 13px / 20px | 12px body and table cells |
| `--text-body` | 14px / 22px | 13px primary prose |
| `--text-lead` | 15px / 24px | 15px highlighted prose |
| `--text-title` | 28px / 34px | 24–30px page titles |
| `--text-kpi` | 22px / 26px | 18px KPI values |

Update the existing `.label` class to consume `--text-eyebrow` rather than hard-coding 10px. Standardize spacing at the component level: panel padding `px-5 py-4`, section gaps `gap-4`, major section spacing `mt-6`, minimum interactive height 36–40px.

## 5. Delivery stages

### Stage 1 — Tokens and base CSS — DONE

- **Effort:** S (~0.5 day). **Impact:** high leverage; no visible change on its own.
- Add the tokens to `globals.css`, update `.label`, add a global `:focus-visible` rule, and set a 14px body default.
- Add a short comment documenting when to use each token.

### Stage 2 — Shared primitives and shell

- **Effort:** M (~2 days). **Impact:** high; changes propagate to every route.
- Files: `src/components/primitives.tsx`, `side-nav.tsx`, `top-bar.tsx`, `app-shell.tsx`, `start-tour-button.tsx`, `tour-provider.tsx`.
- Apply tokens to `PageHeader`, `Panel`, `KpiCard`, nav links, buttons, and the tour bar; increase hit targets and panel padding.

### Stage 3 — Primary routes

- **Effort:** L (~4 days). **Impact:** highest visible improvement.
- Files: `src/app/page.tsx`, `src/components/product-workspace.tsx`, `requirements-table.tsx`, `gantt-chart.tsx`, `evidence-summary.tsx`, `repairability-panel.tsx`, `product-risks.tsx`, `product-configurator.tsx`.
- Files: `src/app/brief/[id]/page.tsx`, `brief-view.tsx`, `brief-shell.tsx`, `brief-full.tsx`, `brief-summary.tsx`, `decision-capture.tsx`, `decision-matrix.tsx`, `decision-list.tsx`.
- Replace arbitrary sizes with tokens; increase table row padding and keep wide tables horizontally scrollable. In `brief-summary.tsx`, change only the `SCREEN` style object — leave `PRINT` untouched.

### Stage 4 — Secondary routes

- **Effort:** M (~2 days). **Impact:** consistency across the app.
- Files: `src/app/risks/page.tsx`, `pipeline/page.tsx`, `methodology/page.tsx`, `changelog/page.tsx`, `about/page.tsx`, `not-found.tsx`, plus their components (`risk-register.tsx`, `milestone-list.tsx`, `watch-queue.tsx`, `trace-tree.tsx`, `freshness-badge.tsx`, `copy-button.tsx`, `print-button.tsx`, `portfolio-heatmap.tsx`).
- Same token sweep; verify long-form methodology text at the new body size.

### Stage 5 — Contrast, forms, and touch targets

- **Effort:** M (~2 days). **Impact:** accessibility and mobile usability.
- Replace `text-zinc-400` with `text-zinc-500` for informational text; keep zinc-400 only for decorative icons. Use zinc-600 on tinted backgrounds where needed.
- Form controls at 16px on viewports below 768px to prevent iOS zoom-on-focus; inputs/selects/textarea at least 40px tall.
- Verify red/amber/green badge contrast on tinted backgrounds.

### Stage 6 — Verification

- **Effort:** S (~1 day). **Impact:** protects against regressions.
- Run `npm run check` (typecheck, lint, tests, data validation, build).
- Use `scripts/screenshot.mjs` to review desktop (1440px) and mobile (390px) renders of portfolio, product, brief, and methodology.
- Confirm the printed brief is still one A4 page and that wide tables scroll rather than break layout.

## 6. Verification results

- `npm run check` green with no warnings: typecheck, lint, 103 tests in 19 files, data validation, and 22 prerendered routes.
- Arbitrary `text-[Npx]` utilities removed from screen surfaces; only intentional microcopy edge cases were converted to `text-eyebrow` (11px).
- `text-zinc-400` replaced with `text-zinc-500` for informational text across the app; global `:focus-visible` ring added.
- Desktop (1440px) and mobile (390px) screenshots reviewed for portfolio, product, brief, and methodology. A brand-wrap issue in the sidebar was found and fixed during review.
- Print check: all four executive briefs still render on one A4 page (974px, 888px, 854px, and 846px print content height).

## 7. Prioritization

Full pass was selected deliberately; the stages still follow a value-first order:

| Stage | Value | Effort | When |
|---|---|---|---|
| 1 — Tokens | Foundation for all changes | S | First |
| 2 — Primitives/shell | Propagates to every route | M | First |
| 3 — Primary routes | Largest visible gain | L | Second |
| 4 — Secondary routes | Consistency | M | Third |
| 5 — Contrast/forms/accessibility | Trust and mobile usability | M | Parallel with 3–4 |
| 6 — Verification | Regression protection | S | Continuous + final |

**MoSCoW:** Must = stages 1, 2, 5 and print preservation; Should = stage 3; Could = stage 4; Won't = changing fonts, adding a UI kit, or a user-selectable font-size setting.

## 8. Risks and mitigations

- **Large diff.** Mechanical token replacement touches many files. Mitigate by staging per section and reviewing each stage independently.
- **One-page print regression.** Larger screen styles must not leak into `PRINT`. Mitigate by editing only the `SCREEN` style object and verifying PDF output.
- **Table overflow.** Larger text in the requirement ledger and risk register may widen tables. Mitigate with existing horizontal scroll containers and tighter column priorities.
- **Contrast overcorrection.** Bumping every zinc-400 to zinc-500 can flatten visual hierarchy. Mitigate by reserving zinc-400 for icons and using weight/size for hierarchy instead.
- **Mobile zoom.** Inputs below 16px trigger iOS zoom; the media-query rule addresses this.

## 9. Definition of done

- `npm run check` green with no warnings.
- No arbitrary `text-[Npx]` utilities remain on screen-facing surfaces outside intentional exceptions (print styles, tour step counter, disclaimer microcopy).
- No informational text uses `text-zinc-400` on a light background.
- Keyboard focus is visible on every interactive element.
- Desktop and mobile screenshots reviewed; brief still prints to one A4 page.
- Static export, deterministic domain layer, and compliance guardrails from `AGENTS.md` remain intact.

## 10. Out of scope

- New fonts, icons, or component libraries.
- Dark mode.
- User-controlled font size or density settings.
- Rewriting page copy or information architecture.
- Changes to regulatory data or the decision engine.
