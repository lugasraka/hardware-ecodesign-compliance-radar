# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: product environmental compliance leads and EPMs at electronics and hardware companies (consumer devices, accessories, industrial hardware) who own regulatory readiness across a product portfolio and prepare NPI gate decisions and executive briefs. Secondary: executives and VPs who read the briefs, and hiring managers evaluating the working prototype as a case study.

## Product Purpose

A portfolio-level compliance workbench for hardware NPI. It turns ecodesign, battery, energy-efficiency, and repairability requirements into product-level assessments, NPI gate deadlines, owners, and executive decisions. Success: a compliance lead can see which products are blocked, which decisions are due, and where revenue is exposed within seconds, then trace any finding to legal text, evidence, and date. Working prototype with illustrative product data and a curated regulatory snapshot; not legal advice.

## Positioning

Separates four things most tools collapse into one status: applicability, technical conformity, evidence, and program timing. Deterministic, traceable rules (typed predicate trees, three-valued logic, no LLM in the compliance path) in a static export that runs anywhere.

## Operating Context

Desk-based workbench used to run portfolio reviews, product gate reviews, and executive brief preparation. The one-page A4 print/PDF brief is a first-class artifact. Demo date is pinned to 20 Nov 2026. Product data is illustrative and labelled; the regulatory snapshot was last verified on 20 Nov 2026. Views: portfolio review, product workspace (summary, requirements, schedule, repairability, evidence, risks), executive brief (summary and full web brief), risk register, regulatory pipeline, methodology, data changelog, about.

## Capabilities and Constraints

Static export (Next.js App Router, TypeScript, Tailwind); no database, API keys, server runtime, auth, workflow, notifications, or audit log. Pure domain layer with no React or Next.js imports. Three-valued logic: missing inputs evaluate to "unknown", never false. Every assessment carries its predicate branch, actual value, expected value, and reason. Interactions: guided tour, live product configurator (what-if), decision capture stored in the browser. The one-page print brief must stay on one A4 page. Brand identity is open; keep product name and all content and data.

## Brand Commitments

Product name "Ecodesign Radar" / "Ecodesign Compliance Radar". Visual identity is fully open for the redesign: palette, typography, shell, and shape language may be replaced. Product truth, content, routes, and behavior remain.

## Evidence on Hand

Live demo at hardware-ecodesign-compliance-radar.vercel.app. Regulatory dataset: 13 instruments, 36 clauses (EU, French, US; India and UK monitored). Eight illustrative products, plus decisions, risks, milestones, and a changelog. Screenshots in docs/screenshots. Documentation in docs/.

## Product Principles

- Portfolio-first: the portfolio view is the home; the product view is the drill-down.
- Unknown is not compliant: keep applicability, conformity, evidence, and timing separate.
- Evidence is separate from conformity: a technical pass without an artifact is still a risk.
- Decisions over status: every finding resolves to an owner, a gate, a required-by date, and a decision.
- Traceable results: every assessment shows its branch, values, and reason; no LLM in the compliance path.

## Accessibility & Inclusion

WCAG AA contrast for body text (4.5:1) and controls/large text (3:1); visible keyboard focus; 16px inputs on small screens; reduced motion respected; color is never the only carrier of status.
