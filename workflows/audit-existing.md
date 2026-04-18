---
applyTo: ""
description: "Workflow: audit an existing codebase for WCAG 2.2 AA conformance. Step-by-step with checkpoints."
tags:
  - accessibility
  - wcag22
  - workflow
  - audit
---

# Workflow: Audit Existing Codebase for WCAG 2.2 Conformance

**Goal:** Systematically evaluate an existing codebase against WCAG 2.2 Level AA.
**Output:** Prioritized list of violations with SC reference, severity, and fix suggestion.
**Duration:** Depends on codebase size. Expect 1-2 hours for a small app (5-10 pages).

---

## Prerequisites

Before starting:
- [ ] Identify the pages/components to audit (full site or scoped)
- [ ] Ensure axe-core is available (`npx @axe-core/cli` or browser extension)
- [ ] Have a screen reader available for manual testing (NVDA on Windows, VoiceOver on Mac)

---

## Phase 1: Automated Scan (≈30% of violations)

### Step 1.1 — Run axe-core on all pages

```bash
npx @axe-core/cli {URL_OR_FILE} --tags wcag2a,wcag2aa,wcag22aa
```

**Checkpoint:** axe-core produces a JSON/HTML report.
**If no violations:** Proceed to Phase 2 — automated coverage is only ~30%.
**If violations found:** Log each. Map to SC using `references/axe-core-mapping.md`.

### Step 1.2 — Categorize automated findings

For each violation from axe-core:
1. Identify the SC (axe-core includes this in the output)
2. Rate severity: Critical (blocks usage) / Major (degrades usage) / Minor
3. Group by component/page

**Checkpoint:** You have a table: `| SC | Component | Severity | Count |`

---

## Phase 2: Keyboard Navigation Test

**Covers:** SC 2.1.1, 2.1.2, 2.4.3, 2.4.7, 2.4.11★

### Step 2.1 — Tab through every page

1. Put mouse aside. Use only Tab, Shift+Tab, Enter, Space, Escape, Arrow keys
2. For each interactive element, verify:
   - [ ] Reachable with Tab
   - [ ] Visible focus indicator when focused
   - [ ] Activatable with Enter (links, buttons) or Space (buttons, checkboxes)
   - [ ] Focus indicator not obscured by sticky elements (SC 2.4.11 ★)
3. For modals/dialogs:
   - [ ] Focus moves into modal when opened
   - [ ] Tab cycles within modal (focus trap)
   - [ ] Escape closes modal
   - [ ] Focus returns to trigger element when closed

**Checkpoint:** List of keyboard-inaccessible elements.

### Step 2.2 — Verify focus order

1. Tab order must follow visual layout (left-to-right, top-to-bottom for LTR)
2. No unexpected focus jumps
3. No "lost focus" (focus disappears from viewport)

**Checkpoint:** Focus order matches logical reading order.

---

## Phase 3: Screen Reader Test

**Covers:** SC 1.1.1, 1.3.1, 3.3.1, 3.3.2, 4.1.2, 4.1.3
**Detailed protocol:** `references/screen-reader-testing.md`

### Step 3.1 — Navigate with screen reader

1. Turn on NVDA (Windows) or VoiceOver (Mac)
2. Navigate page using screen reader commands (arrows, Tab, heading navigation)
3. For each element, verify:
   - [ ] Images: meaningful alt text (not "image", not "photo", not empty if informative)
   - [ ] Headings: correct hierarchy (h1 → h2 → h3, no skipping)
   - [ ] Forms: labels announced, required fields announced, errors announced
   - [ ] Buttons/links: name and role announced correctly
   - [ ] Custom widgets: role, state, and value announced (aria-expanded, aria-selected, etc.)

**Checkpoint:** List of elements with missing/incorrect screen reader announcements.

### Step 3.2 — Test dynamic content

1. Trigger form validation errors — SR must announce errors (`role="alert"`)
2. Trigger toasts/notifications — SR must announce them (`aria-live`)
3. Open/close accordions, tabs, menus — SR must announce state changes

**Checkpoint:** All status messages and state changes are announced.

### Step 3.3 — Mobile screen reader test

If the site has a mobile audience (most sites do), test on real devices.
**Detailed protocol:** `references/screen-reader-testing.md` → "Mobile Testing Protocol" (Steps M1–M7)

1. Test on iOS (VoiceOver + Safari) and Android (TalkBack + Chrome)
2. Verify touch targets ≥24×24 CSS px (SC 2.5.8★)
3. Navigate with screen reader gestures — verify name/role/state announced
4. Test forms with on-screen keyboard and screen reader
5. Rotate device, increase system font size, enable dark mode
6. Verify gesture alternatives exist for swipe/drag interactions

**Checkpoint:** Mobile-specific findings logged with device/platform noted.

---

## Phase 4: Visual/CSS Review

**Covers:** SC 1.4.3, 1.4.10, 1.4.11, 1.4.12

### Step 4.1 — Contrast check

1. Use browser DevTools or WCAG contrast checker on text elements
2. Normal text: ≥4.5:1 (SC 1.4.3)
3. Large text (≥18pt or ≥14pt bold): ≥3:1
4. Non-text (borders, icons, focus rings): ≥3:1 (SC 1.4.11)

### Step 4.2 — Reflow at 320px

1. Set browser viewport to 320px width (or zoom to 400%)
2. Verify: no horizontal scrollbar (except for data tables, maps, diagrams)
3. All content remains readable and functional

### Step 4.3 — Text spacing override

1. Apply text spacing bookmarklet: https://www.html5accessibility.com/tests/tsbookmarklet.html
2. Verify: no text cut off, no overlapping, layout still functional

**Checkpoint:** List of contrast, reflow, and spacing failures.

---

## Phase 5: WCAG 2.2 New Criteria Check

**Covers:** SC 2.4.11★, 2.5.7★, 2.5.8★, 3.2.6★, 3.3.7★, 3.3.8★

### Step 5.1 — Focus not obscured (SC 2.4.11 ★)

1. Tab through page with sticky header/footer
2. No focused element must be fully obscured

### Step 5.2 — Target size (SC 2.5.8 ★)

1. Measure clickable targets (buttons, links, inputs)
2. Minimum: 24×24 CSS pixels (or has sufficient spacing)

### Step 5.3 — Dragging movements (SC 2.5.7 ★)

1. Identify any drag-and-drop interactions
2. Verify: single-pointer alternative exists for each

### Step 5.4 — Accessible authentication (SC 3.3.8 ★)

1. Go to login/signup page
2. Verify: no cognitive function test required (CAPTCHA puzzle, memorize code)
3. Acceptable: copy-paste password, password manager, passkey, email link

### Step 5.5 — Redundant entry (SC 3.3.7 ★)

1. Find multi-step forms (checkout, registration wizard)
2. Verify: information entered in step 1 is not re-requested in later steps
   (unless auto-populated or "same as" checkbox provided)

### Step 5.6 — Consistent help (SC 3.2.6 ★)

1. Check help/support/contact mechanisms across pages
2. Verify: help is in the same relative position on every page

**Checkpoint:** List of WCAG 2.2-specific failures.

---

## Phase 6: Generate Report

Compile findings into this format:

```
| # | SC | Name | Level | Severity | Component | Description | Fix |
|---|---|---|---|---|---|---|---|
| 1 | 2.4.7 | Focus Visible | AA | Critical | Global CSS | outline:none without replacement | Add :focus-visible styles |
```

**Sort by:** Severity (Critical → Major → Minor), then by Level (A → AA).

**Final checkpoint:** Every finding has a SC reference, a severity, and a fix suggestion.

---

## What's Next?

If you are running this audit as part of the full accessibility workflow
(`workflows/audit-fix-enhance.md`), return to the master workflow with the
report. The next step is **Phase 2: Fix** — the agent will categorize each
finding, apply auto-fixes, propose semi-auto fixes for your confirmation,
and list manual residuals.

If you only needed a report, you're done. Consider running the full
`audit-fix-enhance.md` workflow next to actually fix the findings.
