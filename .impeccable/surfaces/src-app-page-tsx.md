---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: []
---

# Surface brief — Cover (`/`)

- **Mode:** Persuade (front door). The destination, `/portfolio/`, stays Operate.
- **Primary target:** `src/app/page.tsx`
- **World:** Inherits the established Statute Book world from `DESIGN.md` (North Star: "The Living Statute Book"). No new visual world and no new tokens; the cover uses the same palette, type voices, hairlines, and status stamps at full commitment (indigo cloth cover, gold rule and CTA, paper specimen card).
- **Audience:** First-time evaluators — hiring managers and visitors to the live demo — plus the returning compliance lead who wants one predictable click into the workbench.
- **Job:** Say what the product is, prove the mechanism with real portfolio data before the app opens, and route readers into the workbench (portfolio, guided tour, brief, methodology). Never a gate: no modal, no interstitial, no auto-redirect; deep links to workbench routes stay direct.
- **Proof:** Computed at build from the same engine and data as the app: 6 of 8 products blocked, 12 market-access findings, 2 decisions due within 90 days, $29.0B revenue exposed; the Article 11(1)–(2) operative clause with its highlight, the Orbit 2028 consequence chain, and decision due 17 Feb 2027; 13 instruments · 36 clauses · 8 products.
- **Structure:** Docket masthead · Literata title "What needs a decision." and deck · primary "Enter the portfolio" (gold) + secondary "Start the guided tour" + quiet links to the executive brief and methodology · paper specimen card · below-the-fold ruled contents index + about-this-demo note + footer.
- **Constraints:** Static export; cover is a server component with one client island (tour button); TourProvider lives at the root so the cover can start the tour and navigate to `/portfolio/`; the workbench keeps its chrome via the `(workbench)` route-group layout; AA contrast on indigo; 11px screen-type floor; focus ring gold on indigo; reduced motion respected; no stock imagery, no feature-card grid, no fabricated claims.
- **Open decisions:** none — confirmed by the user: cover at `/`, workbench at `/portfolio/`, full-indigo cloth cover, "Enter the portfolio" as the primary action, cover always shown at `/`.
