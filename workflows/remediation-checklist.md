# Remediation Checklist

Use this checklist **after an audit** to prioritize and track fixes. Order is
by impact: critical barriers first, then legal requirements, then enhancements.

---

## How to Use

1. Run the audit workflow (`workflows/audit-existing.md`)
2. Copy the relevant sections below into your project's issue tracker
3. Check off items as you fix them
4. Re-run axe-core after each batch to verify

---

## Phase 1 — Critical Barriers (fix immediately)

These prevent entire user groups from using the site.

### Keyboard Access
- [ ] All interactive elements reachable via Tab (SC 2.1.1)
- [ ] No keyboard traps — user can always Tab away (SC 2.1.2)
- [ ] Focus is visible on every interactive element (SC 2.4.7)
- [ ] Focus not obscured by sticky headers/footers (SC 2.4.11★)
- [ ] Modals trap focus correctly and return focus on close

### Screen Reader Access
- [ ] Every `<img>` has meaningful `alt` (or `alt=""` for decorative) (SC 1.1.1)
- [ ] Every form input has a visible `<label>` (SC 1.3.1, 3.3.2)
- [ ] Page has `<html lang="xx">` (SC 3.1.1)
- [ ] Custom widgets have correct `role`, `aria-*` states (SC 4.1.2)
- [ ] Status messages use `role="status"` or `aria-live` (SC 4.1.3)

### Content Access
- [ ] Text contrast ≥ 4.5:1 (normal) or ≥ 3:1 (large) (SC 1.4.3)
- [ ] Non-text contrast ≥ 3:1 for UI components and graphics (SC 1.4.11)
- [ ] Information not conveyed by color alone (SC 1.4.1)

---

## Phase 2 — Legal Compliance (Level A + AA)

These are required by EAA, ADA, EN 301 549.

### Structure & Semantics
- [ ] Heading hierarchy is logical (h1 → h2 → h3, no skips) (SC 1.3.1)
- [ ] Skip link to main content as first focusable element (SC 2.4.1)
- [ ] Page has descriptive `<title>` (SC 2.4.2)
- [ ] Links have descriptive text (not "click here") (SC 2.4.4)
- [ ] Headings and labels are descriptive (SC 2.4.6)

### Forms
- [ ] Identity fields have `autocomplete` attribute (SC 1.3.5)
- [ ] Error messages are specific and linked to fields (SC 3.3.1, 3.3.3)
- [ ] Forms pre-populate data from previous steps (SC 3.3.7★)
- [ ] Error prevention for financial/legal data (SC 3.3.4)

### Navigation
- [ ] Consistent navigation across pages (SC 3.2.3)
- [ ] Consistent identification of components (SC 3.2.4)
- [ ] Help mechanism in consistent location (SC 3.2.6★)

### Responsive & Reflow
- [ ] Content reflows at 320px width without horizontal scroll (SC 1.4.10)
- [ ] Text spacing override doesn't break layout (SC 1.4.12)
- [ ] Content on hover/focus is dismissible, hoverable, persistent (SC 1.4.13)

### Media
- [ ] Pre-recorded video has captions (SC 1.2.2)
- [ ] Pre-recorded audio has transcript (SC 1.2.1)
- [ ] No content flashes more than 3 times per second (SC 2.3.1)

### Input
- [ ] No path-based gestures required without alternative (SC 2.5.1)
- [ ] Dragging has single-pointer alternative (SC 2.5.7★)
- [ ] Touch targets ≥ 24×24px with spacing (SC 2.5.8★)

### Authentication
- [ ] No cognitive function test for login (SC 3.3.8★)
- [ ] Password fields allow paste and password managers

### Timing
- [ ] Timed content can be turned off, adjusted, or extended (SC 2.2.1)
- [ ] Auto-updating content can be paused/stopped (SC 2.2.2)

---

## Phase 3 — Enhancements (context-dependent)

Apply based on site type — consult `references/site-type-priorities.md`.

### High-Value AAA Criteria
- [ ] Enhanced contrast ≥ 7:1 (SC 1.4.6) — healthcare, elderly audience
- [ ] Target size ≥ 44×44px (SC 2.5.5) — mobile-first, elderly audience
- [ ] Focus appearance meets 2px + area (SC 2.4.13) — all sites benefit
- [ ] Audio description for video (SC 1.2.5) — educational platforms
- [ ] Sign language for video (SC 1.2.6) — government, healthcare
- [ ] Extended audio description (SC 1.2.7) — educational
- [ ] Reading level ≤ lower secondary (SC 3.1.5) — government, healthcare

### Context-Specific Enhancements
- [ ] E-commerce: error prevention on financial transactions (SC 3.3.4)
- [ ] E-commerce: redundant entry elimination in checkout (SC 3.3.7★)
- [ ] SaaS: keyboard alternatives for all drag interactions (SC 2.5.7★)
- [ ] Government: all A+AA with no exceptions
- [ ] Healthcare: strict language tagging (SC 3.1.1, 3.1.2)

---

## Phase 4 — Validation (after fixes)

- [ ] Re-run axe-core — compare violation count before/after
- [ ] Tab through entire page with keyboard only — all features reachable?
- [ ] Test with screen reader (NVDA or VoiceOver) — all content announced?
- [ ] Zoom to 200% — does everything reflow correctly?
- [ ] Set 320px viewport — no horizontal scroll needed?
- [ ] Apply text spacing override — no content clipped?
- [ ] Check `prefers-reduced-motion` — animations respect preference?
- [ ] Generate final report with `a11y-report` tool

---

## Severity Guide

Use this to prioritize when resources are limited:

| Severity | Definition | Action |
|---|---|---|
| **Critical** | Feature completely blocked for a user group | Fix in current sprint |
| **Serious** | Feature usable but with extreme difficulty | Fix in current sprint |
| **Moderate** | Workaround exists but creates friction | Fix in next sprint |
| **Minor** | Cosmetic or edge case | Backlog |

---

★ = New in WCAG 2.2
