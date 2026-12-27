---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: []
---

# Surface brief — Ecodesign Radar, all routes

- **Mode:** Operate
- **Primary target:** `src/app/page.tsx` (portfolio review); the same world extends to every route.
- **Related targets:** `src/app/products/[id]/page.tsx`, `src/app/brief/[id]/page.tsx`, `src/app/risks/page.tsx`, `src/app/pipeline/page.tsx`, `src/app/methodology/page.tsx`, `src/app/changelog/page.tsx`, `src/app/about/page.tsx`
- **Audience:** product environmental compliance leads and EPMs at electronics and hardware OEMs, at their desks, preparing gate decisions and executive briefs.
- **Job:** see which products are blocked, which decisions are due, and where revenue is exposed within seconds; then trace any finding to clause, evidence, owner, and date.
- **Proof:** live computed portfolio (6 of 8 products blocked, 12 market-access findings, 2 decisions due in 90 days, $29.0B exposed), the Orbit 2028 Article 11 battery decision, 13 instruments, 36 clauses, one-page A4 print brief.
- **Constraints:** static export; no backend; preserve routes, factual copy, data, domain layer, decision capture, tour, configurator, print brief on one A4 page; AA contrast; reduced motion; all routes in one pass.
- **Open decisions:** none — direction chosen by the user on the decision page (Statute Book).

## Direction contract

**THESIS:** The workbench is a living consolidated statute: every finding is annotated in the margin of the law it comes from, and status colour does the work of a legal stamp. It refuses the pale card-grid dashboard that hides the portfolio behind chrome.

**OWN-WORLD:** Gazette paper (#f4f1e8) on a committed deep indigo shell (#0f2454) with gold (#e3b23c) as the single active overlay; ink #14161c and ruled hairlines #d6d0bf; Public Sans for the interface, Literata only for operative legal text, Geist Mono for dates, docket numbers, and figures. Panels meet at ruled seams, never shadows. Status is a solid stamp: blocker #b3261e, at risk #dd9a2b, compliant #1c6b4a, unknown #5a58a6, not applicable #d4cebd. Signature: a left margin rail carrying section marks, article citations, due dates, and amendment flags beside the content; selecting a row inverts it to ink on paper.

**STORY:** A compliance lead lands on "What needs a decision.", reads the three-line situation, scans the consolidated schedule with the Orbit 2028 row already marked as the ask, sees the four decisions ranked by date, and opens the battery brief. The hiring manager follows the same path through the tour.

**FIRST VIEWPORT:** Deep indigo navigation rail on the left; a ruled masthead line with as-of date and one primary action; "What needs a decision." at display scale with the situation sentence; a ruled three-stat band (6 of 8 blocked, 2 decisions due, $29.0B exposed); the consolidated schedule at 2/3 width with the Orbit 2028 row inverted in ink; the decisions register at 1/3 width with 17 Feb 2027 marked NEXT; the operative Article 11 clause in Literata with the decisive phrase gold-highlighted and its citation in the margin.

**FORM:** Grounded direction 7 of 7 (Statute Book), rolled assigned; seed:0498f09ad880d18d. Code-led build; chosen sketch `.impeccable/mocks/decision/assigned.html` is the composition.

**FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
