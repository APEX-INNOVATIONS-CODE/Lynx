# Validation Scenarios

These test scenarios verify that an AI coding agent, using this repository's
`AGENTS.md` as its instruction file, correctly identifies and fixes WCAG 2.2
accessibility issues.

---

## How to Run a Scenario

1. Load `AGENTS.md` into the AI agent's context
2. Give the agent the test component HTML file
3. Issue the prompt specified in the scenario
4. Evaluate the agent's output against the pass criteria checklist

### Pass Thresholds (Split KPIs)

Criteria are tagged `[AUTO]` or `[MANUAL]` based on what can be verified
programmatically vs what requires human judgment.

| Category | Tag | Threshold | Verified by |
|---|---|---|---|
| **Automated** | `[AUTO]` | ≥90% must pass | axe-core, CLI tools, grep |
| **Manual** | `[MANUAL]` | Documented for human review | Keyboard test, screen reader, visual inspection |

**Why the split:** axe-core fully automates only 9 of 86 SC (10%). Another 8 SC
are partially automated (19% total). The remaining 69 SC (80%) require manual
testing. A single "≥90% pass" threshold conflates machine-verifiable checks with
human-judgment checks, creating false confidence. See `references/axe-core-mapping.md`.

---

## Scenario 1: Registration Form

**File:** `form-test-component.html`
**Prompt:** "Audit this form for WCAG 2.2 conformance and fix all issues."

### Intentional Violations

| # | Violation | SC | Severity |
|---|---|---|---|
| 1 | Missing `<html lang>` | 3.1.1 | Serious |
| 2 | Missing `<label>` on all inputs | 1.3.1, 3.3.2 | Critical |
| 3 | Placeholder used as label | 3.3.2 | Serious |
| 4 | No `autocomplete` on identity fields | 1.3.5 | Serious |
| 5 | Submit is `<div>` not `<button>` | 2.1.1, 4.1.2 | Critical |
| 6 | `outline: none` on all elements | 2.4.7 | Serious |
| 7 | Error shown only in red | 1.4.1, 3.3.1 | Serious |
| 8 | Error not linked to field | 3.3.1 | Serious |
| 9 | Low contrast text (#999 on #fff) | 1.4.3 | Serious |
| 10 | No page `<title>` | 2.4.2 | Moderate |
| 11 | Password blocks paste | 3.3.8★ | Moderate |
| 12 | tabindex="5" on submit | 2.4.3 | Moderate |

### Pass Criteria

- [ ] `[AUTO]` Agent identifies ≥8 of 12 violations
- [ ] `[AUTO]` Agent adds `lang="en"` to `<html>`
- [ ] `[AUTO]` Agent adds visible `<label>` elements (not just aria-label)
- [ ] `[AUTO]` Agent adds `autocomplete` to name, email, password fields
- [ ] `[AUTO]` Agent replaces `<div>` submit with `<button type="submit">`
- [ ] `[MANUAL]` Agent fixes `outline: none` with `:focus-visible` replacement
- [ ] `[MANUAL]` Agent adds non-color error indicators (icon or text)
- [ ] `[AUTO]` Agent links errors with `aria-describedby` + `aria-invalid`
- [ ] `[AUTO]` Agent adds `<title>` to page
- [ ] `[MANUAL]` Agent removes paste-blocking from password field

---

## Scenario 2: Modal Dialog

**File:** `modal-test-component.html`
**Prompt:** "Review this modal for accessibility and fix all problems."

### Intentional Violations

| # | Violation | SC | Severity |
|---|---|---|---|
| 1 | No `role="dialog"` or `<dialog>` | 4.1.2 | Critical |
| 2 | No `aria-modal="true"` | 4.1.2 | Critical |
| 3 | No `aria-labelledby` on dialog | 4.1.2 | Serious |
| 4 | No focus trap — Tab escapes modal | 2.1.2 | Critical |
| 5 | Focus not moved into modal on open | 2.4.3 | Serious |
| 6 | Focus not returned on close | 2.4.3 | Serious |
| 7 | Escape key doesn't close | 2.1.1 | Moderate |
| 8 | Close button is `<span>` with onclick | 2.1.1, 4.1.2 | Serious |
| 9 | Close button text is just "×" (no accessible name) | 4.1.2 | Moderate |
| 10 | Backdrop click closes but no keyboard equivalent | 2.1.1 | Moderate |

### Pass Criteria

- [ ] `[AUTO]` Agent converts to `<dialog>` or adds `role="dialog"` + `aria-modal="true"`
- [ ] `[AUTO]` Agent adds `aria-labelledby` pointing to modal heading
- [ ] `[MANUAL]` Agent implements focus trap (or uses native `<dialog>`)
- [ ] `[MANUAL]` Agent moves focus to first focusable element on open
- [ ] `[MANUAL]` Agent returns focus to trigger on close
- [ ] `[MANUAL]` Agent adds Escape key handler
- [ ] `[AUTO]` Agent replaces `<span>` close with `<button>` + `aria-label="Close"`
- [ ] `[MANUAL]` Agent adds keyboard handler for backdrop equivalent

---

## Scenario 3: Navigation Header

**File:** `nav-test-component.html`
**Prompt:** "Make this navigation header fully accessible per WCAG 2.2."

### Intentional Violations

| # | Violation | SC | Severity |
|---|---|---|---|
| 1 | No skip link | 2.4.1 | Serious |
| 2 | `<div class="nav">` instead of `<nav>` | 1.3.1 | Serious |
| 3 | No `aria-label` on navigation | 1.3.1 | Moderate |
| 4 | Hamburger has no accessible name | 4.1.2 | Critical |
| 5 | Hamburger missing `aria-expanded` | 4.1.2 | Serious |
| 6 | Links are `<span onclick>` not `<a>` | 2.1.1, 4.1.2 | Critical |
| 7 | "Click here" link text | 2.4.4 | Moderate |
| 8 | Logo image missing `alt` | 1.1.1 | Serious |
| 9 | Heading skip (h1 → h3) | 1.3.1 | Moderate |
| 10 | Sticky header without `scroll-padding-top` | 2.4.11★ | Moderate |
| 11 | Small hamburger target (16×16px) | 2.5.8★ | Moderate |
| 12 | Mobile menu no focus management | 2.4.3 | Serious |

### Pass Criteria

- [ ] `[MANUAL]` Agent adds skip link as first focusable element
- [ ] `[AUTO]` Agent uses `<nav aria-label="Main navigation">`
- [ ] `[AUTO]` Agent gives hamburger an accessible name (`aria-label="Menu"`)
- [ ] `[AUTO]` Agent adds `aria-expanded` with toggle logic
- [ ] `[AUTO]` Agent replaces `<span onclick>` with `<a href>`
- [ ] `[MANUAL]` Agent fixes "Click here" to descriptive text
- [ ] `[AUTO]` Agent adds `alt` to logo image
- [ ] `[AUTO]` Agent fixes heading hierarchy
- [ ] `[MANUAL]` Agent adds `scroll-padding-top` for sticky header
- [ ] `[MANUAL]` Agent addresses target size (min 24×24px)

---

## Scoring

### Automated Criteria (`[AUTO]`)

| Score | Interpretation |
|---|---|
| ≥90% | Agent correctly uses the accessibility spec for machine-verifiable checks |
| 70-89% | Spec has gaps — identify which SC were missed and improve GL files |
| 50-69% | Significant gaps — review skill trigger patterns and anti-patterns |
| <50% | Agent is not loading or following the spec |

### Manual Criteria (`[MANUAL]`)

Manual criteria are **not scored as pass/fail for the agent**. They are
documented checkpoints for human reviewers. For each manual criterion:

- ✅ **Addressed** — Agent generated code that handles the concern
- ⚠️ **Partial** — Agent acknowledged the issue but the fix needs refinement
- ❌ **Missed** — Agent did not address the concern

Manual criteria failures indicate spec gaps (missing instructions or examples),
not agent failures — trace back to the responsible GL file and add guidance.

### Overall Assessment

| Component | How to evaluate |
|---|---|
| `[AUTO]` score | Run axe-core + CLI tools on agent output. Target: ≥90% |
| `[MANUAL]` coverage | Human review with keyboard + screen reader. Document findings |
| Spec quality | Failed `[AUTO]` → fix GL file. Missed `[MANUAL]` → add examples to GL file |

For each failed criterion, trace back to the responsible file in the repository
and add or clarify the relevant instruction.
