---
name: Ecodesign Compliance Radar
description: A living consolidated statute for hardware NPI compliance — gazette paper, a committed deep indigo shell, a single gold active overlay, and solid status stamps.
colors:
  paper: "#f4f1e8"
  surface: "#fbfaf6"
  ink: "#14161c"
  ink-soft: "#2f3545"
  muted: "#5c6070"
  rule: "#d6d0bf"
  rule-strong: "#b8b19f"
  indigo: "#0f2454"
  indigo-deep: "#0a1a3d"
  gold: "#e3b23c"
  gold-soft: "#f1d998"
  gold-mark: "#efc65b"
  status-red: "#b3261e"
  status-amber: "#dd9a2b"
  status-emerald: "#1c6b4a"
  status-violet: "#5a58a6"
  wash-red: "#f7e4df"
  wash-amber: "#fbf1d9"
  wash-emerald: "#e3f0e9"
  wash-indigo: "#eef1f7"
  selection: "#f1d27c"
  print-sheet: "#ffffff"
typography:
  display:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "40px"
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: "-0.035em"
  kpi:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "34px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.03em"
    fontFeature: "tabular-nums"
  brief-title:
    fontFamily: "Literata, Georgia, Times New Roman, serif"
    fontSize: "28px"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  clause:
    fontFamily: "Literata, Georgia, Times New Roman, serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  lead:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
  secondary:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: "0.12em"
  mono:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "0.02em"
  cover:
    fontFamily: "Literata, Georgia, Times New Roman, serif"
    fontSize: "64px"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  stat:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "26px"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
    fontFeature: "tabular-nums"
rounded:
  xs: "1px"
  sm: "2px"
  md: "3px"
  lg: "4px"
  full: "9999px"
spacing:
  2xs: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "20px"
  xl: "24px"
  2xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.indigo}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
  button-primary-hover:
    backgroundColor: "{colors.indigo-deep}"
  button-gold:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "6px 16px"
  button-gold-hover:
    backgroundColor: "{colors.gold-soft}"
  cover-cta:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
  cover-cta-hover:
    backgroundColor: "{colors.gold-soft}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
  panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "16px"
  clause-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "12px 16px"
  kpi-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    padding: "10px 12px 12px"
  status-stamp-blocker:
    backgroundColor: "{colors.status-red}"
    textColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    padding: "2px 6px"
  status-stamp-at-risk:
    backgroundColor: "{colors.status-amber}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "2px 6px"
  status-stamp-compliant:
    backgroundColor: "{colors.status-emerald}"
    textColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    padding: "2px 6px"
  status-stamp-unknown:
    backgroundColor: "{colors.status-violet}"
    textColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    padding: "2px 6px"
  decision-row-highlight:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    padding: "8px 12px 8px 8px"
  margin-rail:
    textColor: "{colors.muted}"
    width: "124px"
---

# Design System: Ecodesign Compliance Radar

## Overview

**Creative North Star: "The Living Statute Book"**

Ecodesign Compliance Radar looks and reads like a working consolidated statute: gazette paper pages ruled by hairline seams, a committed deep indigo shell, and margin annotations that sit beside the finding they govern. The cover at `/` is a full-bleed indigo frontispiece — a 2px gold rule, the Literata frontispiece title "What needs a decision.", and a paper specimen card quoting Article 11 with its decisive phrase marked in gold — that opens into the workbench. The workbench at `/portfolio/` opens on "What needs a decision." — a three-stat band, a consolidated schedule with the Orbit 2028 row already inverted in ink, a four-row decision register with the first ask flagged, and the operative Article 11 clause set in Literata with its decisive phrase marked in gold.

Everything is flat and ruled. Panels are square-ish cards with a 1px rule border on paper or surface, separated by 20px gutters or 1px seams, never lifted by shadows. Colour is evidence, not decoration: status is a solid stamped block (blocker red, at-risk amber, compliant emerald, unknown violet) with an icon and a mono uppercase label, and gold is spent on the active layer — the current nav item, the active tab underline, the marked clause phrase, the START HERE flag, and the tour's action — plus the cover's own frontispiece accents (rule, CTA, specimen edge, section headings). The palette refuses the pale card-grid dashboard; density is high, tables and lists are the main instruments, and the one-page A4 brief is treated as a first-class printed document rather than a screenshot of the web page.

This world is built in code on Next.js and Tailwind v4: tokens live in `@theme` in `src/app/globals.css`, fonts load through `next/font/google`, and all workbench routes (the `(workbench)` route group) share the same shell (232px indigo navigation rail, 52px ruled top bar, 1500px main measure). The cover at `/` and the minimal centered not-found page stand outside that shell; the root layout holds the fonts, metadata, `TourProvider`, and `TourBar`.

**Key Characteristics:**
- Gazette paper (#f4f1e8) pages with surface (#fbfaf6) panels, ink (#14161c) text, and 1px rule (#d6d0bf) hairlines; flat, no panel shadows.
- Committed deep indigo (#0f2454) shell on the left navigation rail, primary buttons, active controls, and the full-bleed cover at `/`, with gold (#e3b23c) as the single active overlay.
- Solid rectangular status stamps in Geist Mono 11px uppercase: #b3261e blocker, #dd9a2b at risk, #1c6b4a compliant, #5a58a6 unknown; not applicable is uncoloured neutral.
- Public Sans for the interface, Literata only for operative legal text, brief document titles, and the cover frontispiece title and specimen quote, Geist Mono for dates, docket numbers, figures, stamps, and uppercase field labels.
- A full-bleed indigo cover at `/` with its own mono header, frontispiece title, paper specimen card, ruled contents index, and no workbench chrome; the workbench lives at `/portfolio/` under the `(workbench)` route group.
- A 124px left margin rail (§ 01, § 02, § 03, docket references) that hides below lg; rows marked as the ask or highlighted invert to ink (#14161c) with surface text and a 7px gold square.
- Print-only A4 brief that collapses to one page at 8.5pt root type with 10mm page margins on a #ffffff print sheet.

## Colors

A gazette-paper neutrals set, one committed indigo shell, one gold active overlay, and four status stamps that carry all semantic colour.

### Primary
- **Committed Indigo** (`indigo`, #0f2454): the left navigation rail and mobile nav bar, the full-bleed cover field, primary buttons ("Follow the battery decision", "Generate brief", "Open brief"), active segmented-control fill, "Recommended" badge, section marks (`§ 01`), focus rings, and primary links. `--color-accent` and the Tailwind `blue-700` both resolve to this value.
- **Deep Indigo** (`indigo-deep`, #0a1a3d): hover state for indigo buttons and links, and the border on the indigo tour bar. `blue-800` resolves here.
- **Indigo Wash** (`wash-indigo`, #eef1f7, `blue-50`): background for "The ask" callout, decision-record blocks, and selected-row tints in the requirement ledger and decision matrix; borders use `blue-200` (#c3cfe4).

### Accent
- **Active Gold** (`gold`, #e3b23c): the single active overlay — 3px gold left border on the active nav item, 3px gold underline on the active workspace tab, 4px gold left border on the highlighted decision row, 7px square marker on the inverted hero row, the tour step chip and Next button, and the arrow glyph inside primary buttons. On the cover it draws the 2px frontispiece rule, the "Enter the portfolio" link button, the specimen card's `gold/50` edge and 2px quote rule, and the mono uppercase contents and "About this demo" headings.
- **Soft Gold** (`gold-soft`, #f1d998): hover fill for gold buttons (including the cover's "Enter the portfolio" CTA); also the `bg-gold/20` tint behind the START HERE flag and the mobile active nav chip.
- **Mark Gold** (`gold-mark`, #efc65b): the half-height highlight behind the decisive phrase in an operative clause and in the cover specimen's quoted clause, applied as `linear-gradient(transparent 52%, #efc65b 52%)` through `HighlightPhrase`.
- **Selection Gold** (`selection`, #f1d27c): the `::selection` background across the app, paired with ink (#14161c) text; it never replaces the #efc65b clause mark.

### Status
- **Blocker Red** (`status-red`, #b3261e, `red-600`): solid fill for non-compliant stamps, "Late" program stamps, critical 5 × 5 risk cells, and the icon square in the "Can't sell as-is" banner. Tints for notices, evidence, and severity use `wash-red` (#f7e4df, `red-50`) with `red-200` (#e2b1a6) borders and `red-800` (#8a1c15)/`red-900` text.
- **At-Risk Amber** (`status-amber`, #dd9a2b, `amber-400`): solid fill for at-risk stamps and schedule/heatmap cells needing attention, with ink text. High-tier risk cells (`amber-300`, #e0b355) and hazard notices use `wash-amber` (#fbf1d9, `amber-50`) with `amber-200`/`amber-300` borders and `amber-900`/`amber-950` text.
- **Compliant Emerald** (`status-emerald`, #1c6b4a, `emerald-700`): solid fill for compliant stamps and heatmap cells; emerald tints (`wash-emerald` #e3f0e9, `emerald-200` #9fcab6 border, `emerald-800` text) mark "On track", evidence-ready, recommendation callouts, and recorded decisions.
- **Unknown Violet** (`status-violet`, #5a58a6, `violet-600`): solid fill for unknown stamps and heatmap cells, and the result colour of the trace tree's undetermined branch. Violet tints (`violet-50` #ebe9f5, `violet-200` border, `violet-900` text) mark proposal and consultation milestones and the gantt's milestone rows.
- **Not applicable** carries no stamp colour: status pills render with a transparent background and a `zinc-300` (#b8b19f) border at muted text; heatmap cells fall back to `zinc-50` (#f8f5ee) with muted text (non-applicable instruments render an em dash), and the legend swatch is `zinc-200` (#d8d2c1).

### Neutral
- **Gazette Paper** (`paper`, #f4f1e8): page background, footer, and the background behind the margin rail; sticky top bars and tabs use `bg-paper/95` with backdrop blur.
- **Panel Surface** (`surface`, #fbfaf6): panel, card, brief sheet, control background, and the cover's paper specimen card; `--color-white` is remapped to this value, so every `bg-white` in the code resolves to panel surface rather than pure white.
- **Print Sheet White** (`print-sheet`, #ffffff): the `html`/`body` background inside `@media print` only, so the one-page A4 brief prints on pure white once paper and surface are stripped; never used on screen.
- **Statute Ink** (`ink`, #14161c): body text, display headings, inverted hero and hovered schedule rows, 32px risk-score squares on the portfolio page, and the 1.5px top and bottom rules of stat bands and the top bar.
- **Soft Ink** (`ink-soft`, #2f3545): lead descriptions beneath page titles and secondary control text.
- **Docket Grey** (`muted`, #5c6070, `zinc-500`): labels, captions, metadata, descriptions, and inactive icon strokes.
- **Hairline Rule** (`rule`, #d6d0bf): 1px panel borders, dividers, and the `gap-px` grid seam inside the product meta strip.
- **Strong Rule** (`rule-strong`, #b8b19f, `zinc-300`): input and select borders, dashed empty-state borders, not-applicable stamp borders, and the scrollbar thumb. `zinc-200` (#d8d2c1) is the softer inner divider inside brief tables, drawers, and long registers.
- Tailwind's `zinc`, `blue`, `red`, `amber`, `emerald`, and `violet` ramps are remapped in `@theme` to this palette, and text pairings are chosen to meet WCAG AA on paper and surface.

### Named Rules
**The Solid Stamp Rule.** Status is a solid rectangular stamp, never a tinted dot or a pastel pill: 2px radius, 1px border, Geist Mono 11px semibold uppercase, 2px 6px padding, an 11px icon at stroke 2.2, filled with #b3261e (blocker), #dd9a2b (at risk), #1c6b4a (compliant), or #5a58a6 (unknown); not applicable drops the fill and uses a #b8b19f border with muted text.

**The Single Gold Overlay Rule.** Gold (#e3b23c) is the one active-layer colour: active nav edge, active tab underline, highlighted-row edge, clause mark, tour action, hero marker, and the cover's 2px rule, CTA, specimen edge, and section headings. It never becomes a page background, a panel fill, or a decorative band; hover tints stay at `gold/20` or `gold-soft` (#f1d998), and the clause mark is #efc65b.

**The Committed Indigo Shell Rule.** Deep indigo (#0f2454) belongs to the navigation rail, the full-bleed cover field, and primary actions, with #0a1a3d on hover; inside `.on-indigo` surfaces (including the cover), text shifts to #e7ebf6, secondary text to #9fb0d6 or #c9d3ea, and the focus ring switches from indigo to gold (#e3b23c).

## Typography

**Display / Body / Label-Mono Fonts:** Public Sans (`--font-public-sans`, fallback `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`) carries every interface element — display titles, KPI and stat figures, body, tables, buttons, and navigation. Literata (`--font-literata`, fallback `Georgia, "Times New Roman", serif`) is reserved for operative legal text, executive brief titles, and the cover frontispiece title and specimen quote. Geist Mono (`--font-geist-mono`, fallback `ui-monospace, SFMono-Regular, Menlo, monospace`) carries dates, docket and article numbers, figures, status stamps, and uppercase labels. All three load through `next/font/google` with `display: swap`.

### Hierarchy
- **Display** (Public Sans, 800, 40px, line-height 1.06, tracking −0.035em; `text-title`): the single workbench route H1 in `PageHeader` ("What needs a decision.", product names), paired with the margin rail when present; also the not-found H1 at 40px extrabold.
- **Cover title** (Literata, 600, 64px at `sm` and up with line-height 1.02, 40px `text-title` below `sm`, tracking −0.02em; `text-cover`): the frontispiece H1 "What needs a decision." on the cover at `/`, set in white on the indigo field.
- **KPI** (Public Sans, 800, 34px, line-height 1.1, tracking −0.03em, tabular numerals; `text-kpi`): stat band and KPI card figures, tone-coloured by meaning (`red-700`, `amber-700`, `emerald-700`, `indigo`, or `ink`).
- **Stat** (Public Sans, 800, 26px, line-height 1.05, tracking −0.03em, tabular numerals; `text-stat`): compact stat figures in the cover's paper specimen card, tone-coloured `red-700` or `indigo`.
- **Brief title** (Literata, 600, 28px, line-height 1.15, tracking −0.01em): the executive brief decision title in summary, full, and screen views; print sets it at 18pt on the same header rule.
- **Operative clause** (Literata, 400, 15px, line-height 1.55): the quoted legal sentence in the clause card, with a single decisive phrase marked in #efc65b.
- **Lead** (Public Sans, 400, 16px, line-height 1.5; `text-lead`): page-header descriptions, the "What this means" summary line, and section intro copy. On the cover, `text-lead` sets the deck in #c9d3ea and the specimen's Literata blockquote with the #efc65b phrase mark.
- **Body** (Public Sans, 400, 14px, line-height 1.55): default text size on `body`, tables, cards, forms, and buttons.
- **Secondary / Caption** (Public Sans, 400, 13px / 12px): panel descriptions and table sub-labels at 13px; table headers, meta rows, and captions at 12px.
- **Label / Mono** (Geist Mono, 500, 11px, uppercase, tracking 0.12em; `.label`, `.mono`, `.tabular`): field labels above stat figures and KPI cards, status stamps (600 weight, 0.05em tracking), date columns, docket references, risk scores, and folio marks; numeric columns add `font-variant-numeric: tabular-nums`.
- **Print brief** (pt scale): root 8.5pt with 1.3 leading, title 18pt, eyebrow 7.5pt, section titles 7pt, meta labels 6pt, body 7.5–8pt, folio and disclaimer 5.5pt.

### Named Rules
**The Mono Docket Rule.** Every date, article or docket citation, figure, score, status stamp, and uppercase field label is set in Geist Mono; numbers that align in columns carry `tabular-nums`. Public Sans never sets a docket number and Geist Mono never sets body prose.

**The Literata Reserve Rule.** Literata appears in four places: the operative clause text (15px, line-height 1.55, in the clause card), the executive brief or decision title (28px semibold on screen, 18pt in print), the cover frontispiece title (64px semibold at `sm` and up, 40px below, tracking −0.02em), and the cover specimen's quoted clause (16px/1.55 with the #efc65b mark). It never appears in navigation, buttons, panel headers, metrics, or table chrome.

**The 11px Floor Rule.** No screen text is smaller than 11px. The defined scale (eyebrow 11, caption 12, secondary 13, body 14, lead 16, stat 26, kpi 34, title 40, cover 64) is the default, with a few component-specific sizes beside it (Panel header 11.5px, brief title 28px, operative clause 15px); the only sub-11px type lives inside the print-only A4 brief (6pt–8.5pt).

## Layout

Every workbench route in the `(workbench)` route group shares one shell (`AppShell`): a sticky, full-height 232px indigo `SideNav` at `lg` and up (replaced by an indigo `MobileNav` bar below `lg`), a 52px sticky `TopBar` at `lg` and up (paper at 95% with backdrop blur and a 1.5px ink bottom rule), a `<main>` measure of max 1500px with 16px / 24px / 32px horizontal padding at base / `sm` / `lg` and 24–28px vertical padding, and a 1px-ruled footer in 11px mono uppercase. The side nav stacks a gold-bordered 32px radar mark, three mono-uppercase section labels (Workspace, Products · 8, Reference), 3px-left-border nav rows, and a snapshot footnote. The root layout mounts the fonts, metadata, `TourProvider`, and `TourBar`; `/` is the cover and `/not-found` is a minimal centered paper page outside the shell.

The cover at `/` (`src/app/page.tsx`) is its own full-bleed `on-indigo` frame, not `AppShell`: a 1380px centered column with 20 / 32 / 48px side padding at base / `sm` / `lg`, a mono header with the gold-bordered 32px Radar mark and docket line over a 1px white/20 rule, a `lg` two-column grid (`minmax(0,1.02fr) minmax(0,0.98fr)`, 40px gap, 56px at `lg`) holding the frontispiece copy beside the paper specimen card, and a white/20-ruled lower band with the 6-link contents index, the "About this demo" note, and a mono footer.

The portfolio page at `/portfolio/` (`src/app/(workbench)/portfolio/page.tsx`) is the canonical workbench composition: a `PageHeader` with the 124px margin rail (§ 01 · Q4 review · Vol. 2026 · No 11 · 20 Nov 2026), 40px title, 16px situation sentence, and primary action; a § 02 rail beside the three-stat `StatBand`; then an `xl` grid of `minmax(0,1fr) 388px` with 20px gaps, holding the Consolidated schedule heatmap and a § 03 Top risks row on the left, and the Decisions due register plus Article 11 clause card on the right; then a three-column row (Coverage, Regulatory watch, Decision log) and a mono summary line above the footer. Other routes reuse `PageHeader` and `Panel` at their own ratios: product workspace `xl` 1.4fr / 1fr with a 6-cell meta strip, risk register `lg` 1fr / 0.65fr, brief sheet 920px centred, pipeline and methodology single-column panels.

Breakpoints are Tailwind defaults and the only ones used: `sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px. The margin rail and side nav show from `lg`; the brief meta grid and product meta strip step to 5–6 columns from `sm`.

Spacing follows a 4px base with a 4 / 8 / 12 / 16 / 20 / 24 / 32px rhythm: 16px panel body padding, 12px 16px panel headers, 12–20px grid gaps, 24px between page header and content, 8–10px table cell padding, and 40px minimum height on text inputs, selects, and textareas (16px font below 768px to prevent iOS zoom). Print uses `@page { size: A4; margin: 10mm }` with `print-color-adjust: exact`, resets `html`/`body` to the #ffffff print sheet, and the one-page summary stays on one A4 sheet.

### Named Rules
**The Margin Rail Rule.** On `lg` and up, the page header and portfolio sections open a 124px left column in Geist Mono 11px uppercase (line-height 1.55, tracking 0.04em, muted #5c6070) led by a semibold indigo section mark (§ 01, § 02, § 03); the rail hides below `lg` and the content takes the full width.

**The Page Frame Rule.** Every workbench route sits inside the 232px indigo rail, 52px ruled top bar, and 1500px main measure; only the cover at `/` (full-bleed indigo, 1380px frame) and the not-found page replace the shell, and workbench page headers always close with a 1px #d6d0bf rule 24px above the content.

## Elevation & Depth

Flat paper with ruled seams. Panels, cards, tables, and callouts are defined by 1px #d6d0bf borders and #fbfaf6 (surface) or #f4f1e8 (paper) fills; nothing in the content plane casts a shadow. Depth is tonal and typographic: paper page → surface panel → tinted washes (red, amber, emerald, indigo at the 50-level) → ink inversion (#14161c fill, #fbfaf6 text) for the emphasised Orbit 2028 schedule row and any hovered schedule row. Selected decision rows feel raised through a surface fill plus a 1px ink inset outline, not a shadow. The product meta strip makes seams literal with a `gap-px` grid over `bg-rule`.

Shadows appear in exactly two chrome surfaces plus the tour halo; the configurator's toggle knob also carries Tailwind's default small knob shadow inside the drawer.

**Shadow Vocabulary**
- `[data-tour-active]` halo: `outline: 2px solid #0f2454; outline-offset: 4px; box-shadow: 0 0 0 7px rgba(227, 178, 60, 0.4); border-radius: 4px` — the gold ring around the element the guided tour points at (outline turns gold inside `.on-indigo`).
- `shadow-xl` on the guided tour bar: `0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)` — the indigo bar floating at the bottom of the viewport.
- `shadow-2xl` on the what-if configurator drawer: `0 25px 50px -12px rgb(0 0 0 / 0.25)` — the right-hand drawer over a `zinc-950/30` scrim.

### Named Rules
**The Flat Panel Rule.** Cards, panels, tables, and callouts never carry `box-shadow`; separation comes from 1px #d6d0bf borders, 20px gutters, 1px seams, and tonal fills. Only the tour bar, the configurator drawer (and its toggle knob), and the tour highlight halo may cast.

## Shapes

Corners are tight and square-ish, matching the ruled-paper metaphor. The scale is 1px (`rounded-[1px]`) for coverage bars and 8px legend squares, 2px (`rounded-[2px]`) for status stamps, chips, heatmap and risk cells, wash callouts, small controls, and brief tables, 3px (`rounded-[3px]`) for buttons, text inputs, segmented controls, mobile nav chips, the tour bar, and the brief sheet, and 4px (`.card`) for every standard panel and card plus the tour highlight. The cover adds no new radii: its CTA and tour button use the 3px button radius, its specimen card is square (0 radius, 1px `gold/50` border), and its quote carries a 2px gold left rule.

Borders carry the structure: 1px #d6d0bf on panels and dividers; 1px #d8d2c1 inner dividers and 1px #b8b19f field borders; 1.5px ink on the top of `StatBand` and the bottom of `TopBar`; 2px ink under brief headers; 3px gold on active nav rows and the active workspace tab; 4px gold on the highlighted decision row, paired with a 1px ink inset outline. Decorative geometry stays rectilinear: the 7px gold square on the hero row, 8px ink squares holding gold risk scores, 6px-tall coverage bars with 1px radius, and 2.5px diamond gate markers on the gantt.

Full roundness (`rounded-full`) is reserved in this system for progress bars, gantt bar ends, tour dots, and toggle tracks and knobs. A handful of legacy badges still render as pills — risk tier labels, the freshness badge, watch-queue status, and the "Recommended" badge in the decision matrix and print brief — which is drift from the stamp language, not a pattern to extend.

### Named Rules
**The Tight Corner Rule.** Use 2px on stamps, chips, cells, and callouts, 3px on buttons, inputs, tabs, and the brief sheet, and 4px on panels; never round a panel, stamp, or table cell beyond 4px, and keep `rounded-full` to bars, dots, toggles, and knobs.

## Components

**Buttons.** Flat ink or indigo blocks with a 3px radius, no shadow, and a generous target. Primary buttons ("Follow the battery decision", "Generate brief", "Open brief") use `bg-indigo` (#0f2454), `text-paper` (#fbfaf6), 14px semibold, padding 8px 14px (or h-9 px-3 in the product header), 3px radius, hover `indigo-deep` (#0a1a3d); an arrow glyph sits in gold. Outline buttons (Start tour) use transparent fill, a 1px `ink/30` border, ink text, 14px medium, padding 8px 12px (compact 13px, 6px 10px), hover `ink` border plus surface fill. Gold action buttons (tour Next/Finish, tour step chip) use `gold` fill, ink text, 2px radius, padding 6px 16px, hover `gold-soft`. On the cover, the primary "Enter the portfolio" link is a larger gold action (`text-body` 700, ink text, 3px radius, 12px 20px padding, 15px arrow icon, hover `gold-soft`), beside an outlined "Start the guided tour" button (transparent fill, 1px `white/50` border, white text, 3px radius, 12px 16px padding, 13px Play icon, hover gold border and text); `CoverTourButton` is the cover's one client island. Disabled buttons (tour Back at step 0, Reset before modification) drop to 40% opacity with `cursor-not-allowed`. Focus is the global 2px solid #0f2454 ring at 2px offset, switching to #e3b23c inside `.on-indigo`.

**Status stamps.** Solid stamped blocks with an icon and mono uppercase, never rounded pills. `StatusPill` is 2px radius, 1px border, padding 2px 6px, Geist Mono 11px semibold uppercase tracking 0.05em, gap 4px, with an 11px lucide icon at strokeWidth 2.2. Fills: non-compliant `bg-red-600` (#b3261e) with surface text; at risk `bg-amber-400` (#dd9a2b) with ink text; compliant `bg-emerald-700` (#1c6b4a) with surface text; unknown `bg-violet-600` (#5a58a6) with surface text; not applicable transparent with a `zinc-300` border and muted text. Compact mode prints Fail / Risk / Pass / N/A / ?. `ProgramPill` uses tinted washes for On track (emerald), Monitor (indigo/blue), Act now (amber), and a solid red stamp for Late; `EvidencePill` and `SeverityPill` use 50-level washes with 200-level borders and 800-level text (market access red, labeling amber, monitoring neutral); `MarketBadge` is paper fill, rule border, ink-soft text, mono 11px medium uppercase.

**Panels (`.card` / `Panel`).** Ruled paper cards, flat: 4px radius, 1px #d6d0bf border, #fbfaf6 fill, `overflow-hidden`. The header (when titled) is px-4 py-3 with a 1px bottom rule: an 11.5px Geist Mono semibold uppercase tracking 0.13em ink title, optional 13px muted description 4px below, and an optional right-aligned action (mono 11px count or indigo link). Body padding is 16px; flush table, heatmap, and decision-list panels pass `p-0`. Panels never shadow; they sit in 20px gaps (`gap-5`) or 12px (`gap-3`).

**Page header and margin rail.** `PageHeader` is bottom-ruled (1px rule) with 24px padding below and 24px margin. On `lg` the optional eyebrow renders as the 124px margin rail: Geist Mono 11px uppercase, line-height 1.55, tracking 0.04em, muted #5c6070, with an indigo semibold § mark, hidden below `lg`. The title is `text-title` (40px, 800, −0.035em, ink); the description is 16px ink-soft, max-width 36rem, 10px above; actions wrap with 8px gaps and align to the title baseline on `lg`.

**Cover frontispiece.** The full-bleed frontispiece outside `AppShell` (`src/app/page.tsx`, server component plus the `CoverTourButton` island): an `on-indigo` indigo field with a mono header — 32px square gold-bordered Radar mark, `text-body` semibold white wordmark, and right-aligned 11px Geist Mono uppercase #9fb0d6 docket line over a 1px `white/20` rule. The left column opens on a 2px gold rule 64px wide, the frontispiece H1 in Literata (`text-title` 40px below `sm`, `sm:text-cover` 64px semibold, −0.02em, white), a `text-lead` deck in #c9d3ea, an 11px mono meta line in #9fb0d6, the gold "Enter the portfolio" CTA beside the outlined `CoverTourButton`, and two quiet underlined links (`secondary`, semibold #e7ebf6 with `white/30` underline or #c9d3ea with `white/20`, offset 4px, hover gold). The paper specimen card is square, filled `paper`, and reads flat on the indigo field, declared once by its 1px `gold/50` border with no shadow: a mono header ("Specimen · from the workbench" left, indigo semibold "As of 20 Nov 2026" right) over a 1px rule, a three-cell stat row divided by 1px rules with `.label` captions, `text-stat` 26px extrabold figures in `red-700` or `indigo`, and 11px muted notes, an 11px mono indigo citation line, a Literata `text-lead` blockquote with a 2px gold left rule and the decisive phrase marked by `HighlightPhrase` (#efc65b half-height), three numbered consequence steps (01–03 in 11px mono muted over 13px ink-soft), and an indigo semibold link into the Orbit 2028 workspace. The lower band is separated by a 1px `white/20` rule: a two-column (`sm:grid-cols-2`) 6-link contents index under an 11px Geist Mono gold heading, each row ruled `white/10` with an 11px #8fa2cc number, 13px semibold white underlined link, and 12px #b9c5e2 note; the "About this demo" note and links in 13px #b9c5e2; and an 11px mono uppercase footer in #8fa2cc.

**Stat band and KPI cards.** `StatBand` is capped by a 1.5px ink top rule and a 1px rule bottom rule; at `sm` and up the `Stat` cells sit in a row, each with a 1px right rule (last removed), 12px vertical padding and 20px horizontal padding (first flush-left). Each stat has a `.label` Geist Mono 11px uppercase muted label, a 34px extrabold tabular value colour-coded by tone (`red-700`, `amber-700`, `emerald-700`, `indigo`, or ink), a 13px muted unit on the baseline, and a 13px muted detail line. `KpiCard` is a 1.5px ink-topped surface tile (no radius), padding 10px 12px 12px, hover `zinc-50`; the workspace and pipeline use a 2–4 column grid of them.

**Decision register (`DecisionList`).** A ledger of rows divided by 1px rules, each with a 4px left edge. Normal rows have a transparent left border and hover to surface; the highlighted decision (the first ask) gets a 4px gold left border, surface fill, 1px ink inset outline, and 8px left padding, with the START HERE flag beside its 13px semibold title (border `amber-300`, `bg-gold/20`, Geist Mono 11px medium uppercase, 0.06em tracking, ink, px-1 py-px). The date column is 56px wide in Geist Mono 12px uppercase indigo (day semibold, muted year), the meta line is 11px muted (product · owner), and the right column holds a 12px semibold mono exposure figure with an 11px muted uppercase "exposure" label. Titles shift to indigo on hover.

**Consolidated schedule heatmap (`PortfolioHeatmap`).** An 8-instrument table (min-width 672px, horizontal scroll below) under a 1px ink header rule. Column headers are 12px Public Sans semibold uppercase muted with an 11px mono short code beneath; the product column is sticky-left, 142px, surface-filled, with a 12.5px semibold product name and an 11px muted sub-label (category · status). Each status cell is a 28px-tall `rounded-[2px]` block in Geist Mono 11px semibold tabular, filled by worst status (red, amber, violet, emerald solid; neutral `zinc-50` with muted text; instruments with no applicable clause render an em dash), showing blocker count, else at-risk count, else applicable count. The emphasised Orbit 2028 row is permanently inverted (`bg-ink`, surface text, 7px gold square before the name, sub-label "· the ask"); every other body row inverts to ink on hover, including its sticky product cell. The overall column carries a compact `StatusPill`. The footer legend sits under a 1px rule with 8px square swatches and 13px muted labels.

**Operative clause card.** A `.card` at px-4 py-3 with an 11px Geist Mono semibold uppercase indigo citation line (article · instrument · effective date), a Literata 15px/1.55 ink clause excerpt with the decisive phrase wrapped in a `<mark>` painted by `linear-gradient(transparent 52%, #efc65b 52%)` (px-0.5, inherited text colour), and a 1px-ruled footer row with an 11px muted note and an indigo semibold "Ledger" link with an 11px document icon.

**Executive brief (`BriefSummary`, `BriefFull`, `BriefShell`).** Screen sheet: 920px max width, surface fill, 1px rule border, 3px radius, padding 24px/28px at base and 36px/36px at `sm`; the header closes with a 2px ink rule and holds an 11px Geist Mono semibold uppercase indigo "Executive decision brief" eyebrow, a right-aligned 11px muted note, the Literata 28px semibold title, a 14px muted question, and a 5-column caption meta grid (11px uppercase muted labels over medium `zinc-800` values). Section titles are 13px semibold uppercase tracking 0.12em muted; "The ask" renders as a `blue-50`/`blue-200` 2px-radius callout with a `blue-700` 11px uppercase label and `blue-950` 14px semibold text; "Recommendation" mirrors it in emerald; KPI tiles are `zinc-50` with `zinc-200` borders, 2px radii, 11px uppercase labels, and 18px semibold tabular values; tables sit inside 2px-radius `zinc-200` frames with `zinc-50` header rows, 12px semibold uppercase headers, 12px body cells on `zinc-100` row rules, mono option IDs, and the recommended row tinted `blue-50`. The print variant renders the same structure as a `.print-only` A4 sheet at 8.5pt root, 18pt Literata title, 7.5pt eyebrow, 7pt section titles, 6pt meta labels, 6pt table headers, 5.5pt footnote and disclaimer, and a "1 / 1" folio, with `break-inside-avoid` sections; the brief shell's controls (Summary / Full brief segmented control, Copy Markdown, Print / Save one-page PDF) and back link are `no-print`.

**Navigation (side, mobile, top).** `SideNav`: 232px wide, sticky, full viewport height, `bg-indigo` with #e7ebf6 text, hidden below `lg`. The brand block is px-4 pt-5 pb-4 with a 1px white/15 bottom rule, a 32px square with a 1.5px gold border and 17px Radar icon, a 15.5px bold white name, and an 11px Geist Mono uppercase #9fb0d6 subtitle, followed by an 11.5px #b9c5e2 tagline. Section labels are 11px Geist Mono uppercase tracking 0.12em in #8fa2cc; primary nav rows are 14px with 15px icons, a 3px left border (gold + `bg-white/10` + semibold white when active, transparent border and #c9d3ea text otherwise, hover `bg-white/5`), padding 8px 10px; product rows are 12.5px with a right-aligned 11px mono status (Fail · n in #f4b4aa, At risk #f2cf8b, Pass #9fd6bd, Unknown #c7c3ef, N/A #8fa2cc). `MobileNav` stacks the same brand bar above horizontally scrollable 3px-radius chips. `TopBar` adds the mono uppercase context line, an amber "Illustrative data" tag, a compact outline tour button, a ghost Sources link, and the indigo primary action.

**Workspace tabs and filters.** The product workspace tab bar is sticky (top 52px at `lg`), paper at 95% with blur, 1px ink bottom rule, 14px medium tabs with a 3px transparent bottom border that turns gold with semibold ink text when active (muted text otherwise, hover ink); an 11px mono uppercase "As of 20 Nov 2026" sits at the right from `sm`. Filter bars put a 12px search icon inside an input (h-7 in the risk register, h-8 in the requirement ledger, 2px radius, white fill, 1px `zinc-300` border, 13–14px text, focus border `blue-500` #24488a, outline-none) beside matching selects and a "Clear cell" or "Reset" outline chip; result counts are Geist Mono 13px muted tabular. The product switcher select is h-9, 3px radius, `zinc-300` border, focus `indigo`.

**Guided tour, highlight, and configurator.** `TourBar` is fixed to the bottom (padding 12px, z-50) with a max-w-3xl indigo card (`border-indigo-deep`, 3px radius, `shadow-xl`, padding 16px, #e7ebf6 text): a gold step chip (2px radius, Geist Mono 13px semibold ink), a 14px semibold title, 14px #c9d3ea body, 11px mono uppercase key hint, a 2px-radius close button, and a 1px white/15-ruled footer with Back (disabled at step 0), nine 8px progress dots (gold current, white/25 otherwise), and the gold Next/Finish button. The active target receives `[data-tour-active]`: a 2px indigo outline at 4px offset plus the 7px gold halo ring, radius 4px, gold outline on indigo. `ProductConfigurator` is a right-hand drawer (max-w-md, full height, border-l `zinc-200`, `bg-white` = surface, `shadow-2xl`) over a `zinc-950/30` scrim, with a header (label, 16px title, 13px note, close button), a scrollable body of pill toggles (`accent-color` indigo, knob shadow) and range sliders (`accent-blue-700` = indigo), a wash-amber notice, and a footer with Reset (disabled until modified) and a solid "Done" button. Both close on Escape.

**Data tables, risk heatmap, and trace tree.** Tables are `border-collapse`, left-aligned, with 12px semibold uppercase `zinc-500` headers on `zinc-50` (sticky in long registers), `zinc-100` row rules, 8–10px cell padding, 12–13px body text, and mono tabular numerals. The 5 × 5 risk heatmap is a 44px-cell grid (2px radius, 1px border) toned by score: critical solid red (#b3261e), high solid amber (#dd9a2b), medium `blue-100` over `blue-200`, low emerald wash, empty surface with rule border; the selected cell adds `ring-2 ring-ink ring-offset-2 ring-offset-surface`. `TraceTree` renders 12px result icons (emerald pass, red fail, violet unknown) with 4px-indented child branches behind 1px `zinc-200` left borders, 14px labels, and 12px muted "actual / expected" lines in mono.

**Feedback, empty, and error states.** Amber wash notices (`border-amber-200 bg-amber-50 text-amber-900`, 13px) carry evidence-gap and custom-scenario warnings; the product blocker banner uses `red-50`/`red-200` with a 32px solid red icon square, an 11px mono uppercase red-700 kicker, a `text-lead` 16px bold leading-snug red-950 title, and an outline "Open requirement" button. Empty states are dashed 1px `zinc-300` 3px-radius paper boxes, px-4 py-8, centred, with a 14px medium ink-soft title and 14px muted description. Form validation errors in the decision capture render as a red wash line beneath the fieldset; locked controls use `disabled:opacity-40 disabled:cursor-not-allowed`. The 404 page (`src/app/not-found.tsx`) is a minimal centered paper page with no shell: a 32px indigo-bordered Radar mark beside the `text-body` bold wordmark, an 11px mono indigo "404", a `text-title` 40px extrabold ink heading, `text-lead` ink-soft description, and a 3px-radius primary indigo "Back to portfolio" button beside an outline "Cover" link.

## Do's and Don'ts

### Do:
- **Do** paint the page gazette paper (#f4f1e8) with surface (#fbfaf6) panels, ink (#14161c) text, and 1px #d6d0bf rules; keep panels flat with 4px radius and no shadow.
- **Do** render every status as a solid rectangular stamp (2px radius, 1px border, 2px 6px padding, Geist Mono 11px semibold uppercase, 11px icon): #b3261e blocker, #dd9a2b at risk, #1c6b4a compliant, #5a58a6 unknown; a neutral #b8b19f border for not applicable.
- **Do** reserve gold (#e3b23c) for the active layer: active nav edge, active tab underline, highlighted decision border, clause mark (#efc65b), tour action, and the 7px hero-row square; on the cover it draws the 2px rule, the "Enter the portfolio" CTA, the specimen edge, and the two section headings.
- **Do** keep the deep indigo (#0f2454) shell on the 232px side nav, primary buttons, active segmented controls, and the full-bleed cover field, hovering to #0a1a3d.
- **Do** open on the full-bleed indigo cover at `/` — mono header, Literata frontispiece title, flat paper specimen card on its 1px `gold/50` border, and gold "Enter the portfolio" CTA — and keep workbench routes at `/portfolio/` and its siblings inside the `(workbench)` shell.
- **Do** set workbench route titles in Public Sans 40px/800 at −0.035em with the 124px Geist Mono margin rail at `lg` and up.
- **Do** reserve Literata for operative clause text (15px/1.55), brief titles (28px/600 screen, 18pt print), the cover frontispiece title (64px/600 at `sm` and up, 40px below), and the cover specimen's quoted clause (16px/1.55).
- **Do** set dates, docket and article numbers, figures, scores, stamps, and uppercase field labels in Geist Mono, using `tabular-nums` in aligned columns.
- **Do** keep screen type at 11px or larger, preferring the defined scale (11 / 12 / 13 / 14 / 16 / 26 / 34 / 40 / 64px) over one-off sizes.
- **Do** keep the print brief to one A4 page at 8.5pt root type with 10mm margins on the #ffffff print sheet, an 18pt Literata title, `break-inside-avoid` sections, and all chrome hidden via `no-print`.
- **Do** keep the global focus ring (2px solid #0f2454, offset 2px; gold #e3b23c inside `.on-indigo`), 40px minimum height on text inputs, selects, and textareas, 16px form text below 768px, and the 0.01ms reduced-motion cap.

### Don't:
- **Don't** add `box-shadow`, gradients, or glass blur to panels, cards, tables, or callouts; only the tour bar (`shadow-xl`), the configurator drawer (`shadow-2xl`), its toggle knob, and the tour highlight halo carry depth.
- **Don't** use gold as a background wash, panel fill, or decorative band; keep tints to `bg-gold/20` on the START HERE flag and `gold-soft` (#f1d998) on hover.
- **Don't** set UI chrome, nav, buttons, panel headings, or metrics in Literata, and don't set body prose in Geist Mono.
- **Don't** use pastel pill badges for status or round stamps, cells, and panels beyond 4px; `rounded-full` stays on bars, dots, toggles, and knobs.
- **Don't** invert schedule rows to any colour other than ink (#14161c) with surface (#fbfaf6) text; the emphasised row is the only permanently inverted row and carries the 7px gold square and "· the ask" sub-label.
- **Don't** collapse "unknown" (#5a58a6) into red or amber, and don't rely on colour alone — stamps always pair colour with an icon and a mono text label.
- **Don't** shrink screen text below 11px or hardcode one-off type sizes where `text-eyebrow`, `text-caption`, `text-secondary`, `text-body`, `text-lead`, `text-stat`, `text-title`, `text-cover`, or `text-kpi` applies.
- **Don't** print the web chrome: every nav, tab, tour bar, drawer, and action carries `no-print`, and only the `.print-only` brief renders on paper at its pt scale (8.5pt root, 18pt title, 6pt meta, 5.5pt footer).
- **Don't** give the content plane a second accent hue: indigo, gold, and the four status colours are the whole palette; washes stay at the 50-level with 200-level borders.
- **Don't** add motion beyond colour and transform transitions (Tailwind's 150ms default); any scroll-into-view must stay guarded by `prefers-reduced-motion`.
