---
name: gl-4-1-compatible
applyTo: "**/*.html, **/*.tsx, **/*.jsx, **/*.vue, **/*widget*, **/*modal*, **/*dialog*, **/*toast*, **/*alert*, **/*notification*"
description: "WCAG 2.2 Guideline 4.1 — Compatible. USE THIS SKILL whenever you create or modify: custom ARIA widgets, role/aria-* attributes, accessible names (aria-label, aria-labelledby), live regions (aria-live, role='status', role='alert'), toast notifications, combobox/listbox patterns, or any element that needs to communicate name/role/value to assistive technology. If you're writing any aria-* attribute or building a custom interactive widget — this skill applies. Also covers Safari/WebKit ARIA quirks."
globs:
  - "**/*.html"
  - "**/*.tsx"
  - "**/*.jsx"
  - "**/*.vue"
  - "**/*widget*"
  - "**/*modal*"
  - "**/*dialog*"
  - "**/*toast*"
  - "**/*alert*"
  - "**/*notification*"
tags:
  - accessibility
  - wcag22
  - gl-4-1
---

# Guideline 4.1 — Compatible

**Principle:** 4 — Robust
**Source:** https://www.w3.org/TR/WCAG22/#compatible
**SC in this guideline:** 2 active (1 A, 1 AA, 0 AAA). SC 4.1.1 Parsing is obsolete and removed.
**axe-core coverage:** 1 partial (broad coverage), 0 automated, 1 manual-only

---

## Quick Reference — Level A + AA Criteria

| SC | Name | Level | Test Type | axe-core |
|---|---|---|---|---|
| ~~4.1.1~~ | ~~Parsing~~ | ~~A~~ | ~~Obsolete~~ | ~~Removed in WCAG 2.2~~ |
| 4.1.2 | Name, Role, Value | A | Partial (broad) | `aria-*, button-name, link-name, input-*` |
| 4.1.3 | Status Messages | AA | Manual | — |

---

## SC 4.1.2 — Name, Role, Value

**Level:** A
**Applies to:** every interactive element, every custom widget, every element using ARIA
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html

### Requirement

For all UI components: the name and role are programmatically determinable; states, properties, and values are programmatically determinable and settable; and notification of changes is available to assistive technologies.

**In practice:** Every interactive element must expose three things:
- **Name:** What is it called? (accessible name via label, `aria-label`, `aria-labelledby`)
- **Role:** What type of element is it? (native role or explicit `role`)
- **Value/State:** What is its current state? (`aria-checked`, `aria-expanded`, `aria-selected`, `aria-pressed`, etc.)

### Do This ✅

1. **Use native HTML elements** — they provide name, role, and value automatically:

```html
<!-- ✅ Native button — role=button, name from text content -->
<button>Save</button>

<!-- ✅ Native checkbox — role=checkbox, state from checked attribute -->
<input type="checkbox" id="agree" checked />
<label for="agree">I agree to terms</label>

<!-- ✅ Native link — role=link, name from text -->
<a href="/dashboard">Dashboard</a>
```

2. **For custom widgets, provide all three explicitly:**

```jsx
{/* ✅ Custom toggle — role + state + name */}
<div
  role="switch"
  aria-checked={isOn}
  aria-label="Dark mode"
  tabIndex={0}
  onClick={toggle}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  }}
>
  {isOn ? 'On' : 'Off'}
</div>

{/* ✅ Accordion — button with aria-expanded */}
<h3>
  <button
    aria-expanded={isOpen}
    aria-controls="panel-1"
    onClick={() => setIsOpen(!isOpen)}
  >
    Section Title
  </button>
</h3>
<div id="panel-1" role="region" hidden={!isOpen}>
  Panel content...
</div>

{/* ✅ Disclosure (show/hide) */}
<details>
  <summary>More information</summary>
  <p>Additional details here.</p>
</details>

{/* ✅ Tab interface following ARIA APG pattern */}
<div role="tablist" aria-label="Product information">
  <button role="tab" aria-selected={activeTab === 0} aria-controls="panel-0" id="tab-0">
    Description
  </button>
  <button role="tab" aria-selected={activeTab === 1} aria-controls="panel-1" id="tab-1">
    Reviews
  </button>
</div>
<div role="tabpanel" id="panel-0" aria-labelledby="tab-0" hidden={activeTab !== 0}>
  Product description...
</div>
```

### Don't Do This ❌ (Anti-Patterns)

1. **Interactive `<div>` with no role, no name, no keyboard:**

```jsx
{/* ❌ Screen reader: sees nothing interactive */}
<div className="toggle" onClick={toggle}>
  {isOn ? '✓' : '✗'}
</div>
```

2. **Missing `aria-expanded` on disclosure triggers:**

```jsx
{/* ❌ Screen reader doesn't know menu is expanded */}
<button onClick={() => setMenuOpen(!menuOpen)}>Menu</button>
{menuOpen && <nav>...</nav>}
{/* ✅ Add aria-expanded={menuOpen} to the button */}
```

3. **Invented ARIA attributes:**

```jsx
{/* ❌ aria-toggled does not exist in WAI-ARIA 1.2 */}
<div role="button" aria-toggled="true">Toggle</div>
{/* ✅ Use aria-pressed="true" for toggle buttons */}
```

4. **Wrong ARIA role:**

```jsx
{/* ❌ role="link" on a div that navigates — use <a> or add href behavior */}
<div role="link" onClick={() => navigate('/page')}>Go to page</div>
{/* ✅ Use <a href="/page"> instead */}
```

**Why AI makes this mistake:** AI generates interactive `<div>` elements with `onClick` but without the ARIA contract. It also invents ARIA attributes that don't exist (e.g., `aria-toggled`, `aria-active`) because training data includes hallucinated patterns.

### axe-core Automation

- **Rule IDs (partial list, this SC has the broadest coverage):**
  - `aria-allowed-attr` — ARIA attribute is valid for the element's role
  - `aria-required-attr` — required ARIA attributes are present
  - `aria-valid-attr` — ARIA attribute names are valid
  - `aria-valid-attr-value` — ARIA attribute values are valid
  - `aria-allowed-role` — explicit role is valid for the element
  - `aria-roles` — role value is valid
  - `button-name` — buttons have accessible name
  - `link-name` — links have accessible name
  - `input-image-alt` — input images have alt text
  - `aria-command-name` — command roles have accessible name
  - `aria-meter-name`, `aria-progressbar-name`, `aria-toggle-field-name`

- **What it catches:** Missing accessible names, invalid ARIA attributes, missing required attributes, invalid role values
- **What it misses:** Logical correctness of roles (e.g., using `role="button"` on a link), missing state updates (e.g., `aria-expanded` not updated on click), custom widget keyboard behavior

### Manual Test Steps

1. Navigate to every interactive component with screen reader (NVDA/VoiceOver)
2. Verify screen reader announces: **name** (what it's called), **role** (what type), **state** (current value)
3. Interact with the component — verify state announcements update (e.g., "expanded" → "collapsed")
4. Check ARIA attributes against WAI-ARIA 1.2 spec for validity
5. **Pass criterion:** All interactive elements announce name, role, and current state
6. **Fail criterion:** Any interactive element is silent, announces wrong role, or state doesn't update

### Dependencies

- Required with: SC 2.1.1 (keyboard — custom widgets need both ARIA and keyboard)
- Cross-ref: SC 1.3.1 (structural roles like headings, lists overlap with programmatic roles)
- Cross-ref: SC 3.3.2 (labels on form controls contribute to accessible name)

---

## SC 4.1.3 — Status Messages

**Level:** AA
**Applies to:** toast notifications, form success messages, search results counts, progress indicators, error summaries, chat indicators
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html

### Requirement

Status messages that provide information to the user (without moving focus) must be programmatically determinable through role or properties so they can be announced by assistive technologies. Use ARIA live regions.

### Do This ✅

1. **Non-urgent status updates** — use `role="status"` (or `aria-live="polite"`):

```jsx
{/* ✅ Search results count */}
<div role="status">
  {results.length} results found
</div>

{/* ✅ Form save confirmation */}
<div role="status">
  Settings saved successfully.
</div>

{/* ✅ Loading indicator */}
<div role="status" aria-live="polite">
  {isLoading ? 'Loading...' : 'Content loaded'}
</div>
```

2. **Urgent messages (errors)** — use `role="alert"` (or `aria-live="assertive"`):

```jsx
{/* ✅ Form error summary */}
<div role="alert">
  Please fix 3 errors before submitting.
</div>
```

3. **Progress updates** — use `role="progressbar"`:

```jsx
{/* ✅ Upload progress */}
<div
  role="progressbar"
  aria-valuenow={progress}
  aria-valuemin={0}
  aria-valuemax={100}
  aria-label="Upload progress"
>
  {progress}%
</div>
```

### Don't Do This ❌ (Anti-Patterns)

```jsx
{/* ❌ Status message with no live region — screen reader says nothing */}
<div className="success-toast">
  Item added to cart
</div>

{/* ❌ Using aria-live="assertive" for non-urgent updates — interrupts user */}
<div aria-live="assertive">
  3 results found
</div>
{/* ✅ Use role="status" or aria-live="polite" for search results */}

{/* ❌ Moving focus to status message */}
<div ref={toastRef} tabIndex={-1} role="alert">
  Saved!
</div>
{/* If you move focus, it's no longer a "status message" — it's a dialog */}
```

**Why AI makes this mistake:** AI generates visual toast/notification components but doesn't add live region roles. The toast appears visually but is invisible to screen readers.

### axe-core Automation

- **No axe-core coverage for status messages.** This requires dynamic testing — inserting content and checking screen reader announcements.

### Manual Test Steps

1. Trigger all status messages (submit forms, search, add to cart, errors)
2. With screen reader active, verify each status message is announced without focus moving
3. Verify urgency level: `role="status"` for informational, `role="alert"` for errors
4. **Pass criterion:** All status messages are announced by screen reader
5. **Fail criterion:** Any status update is silent or uses wrong urgency level

### Dependencies

- Cross-ref: SC 3.3.1 (error identification — errors need both text description and announcement)
- Cross-ref: SC 2.2.4 (AAA — user can suppress non-emergency interruptions)
