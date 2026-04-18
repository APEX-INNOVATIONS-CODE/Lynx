---
name: wcag-robust
applyTo: "**/*.html, **/*.tsx, **/*.jsx, **/*.vue, **/*widget*, **/*modal*, **/*dialog*, **/*toast*, **/*alert*"
description: "WCAG 2.2 Robust — how to make custom widgets and dynamic content work with screen readers and assistive technologies. USE THIS SKILL for every interactive component you create or modify. It covers: ARIA attributes, roles, states, accessible names, live regions, status messages, toast notifications, and custom widget contracts. If you're writing any ARIA attribute, any role, any dynamic status message, or any custom interactive widget — this skill applies. This is the most universally needed accessibility skill."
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
tags:
  - accessibility
  - wcag22
  - robust
---

# WCAG 2.2 — Principle 4: Robust

**Definition:** Content must be robust enough that it can be interpreted by a wide variety of user agents, including assistive technologies.
Source: https://www.w3.org/TR/WCAG22/#robust
**Guidelines in this principle:** 1
**Success Criteria:** 1 Level A, 1 Level AA, 0 Level AAA (2 active total). SC 4.1.1 Parsing is obsolete and removed.

---

## When This Skill Activates

This skill applies when the agent is working on files matching:
- `**/*.html, **/*.tsx, **/*.jsx, **/*.vue` — any component with interactive elements or ARIA attributes
- `**/*widget*, **/*modal*, **/*dialog*` — custom widgets requiring name, role, value exposure
- `**/*toast*, **/*alert*, **/*notification*` — status messages requiring live region announcements

**This principle is NON-OPTIONAL.** Load it for EVERY interactive component.

## Guidelines Index

| # | Guideline | File | SC Count | Key SC (A+AA) | Load When |
|---|---|---|---|---|---|
| 4.1 | Compatible | `GL-4.1-compatible.md` | 2 | 4.1.2 (A), 4.1.3 (AA) | Every custom widget, every ARIA usage, every live region |

## Cross-Guideline Rules for Principle 4

These rules apply to EVERY interactive component:

1. **Every interactive element needs to expose Name, Role, and Value** (SC 4.1.2). Screen readers build an accessibility tree from the DOM — if a custom widget doesn't declare its role and state, the screen reader can't tell the user what it is or what it does. It's like having a door without a handle. Custom widgets need:
   - **Name:** accessible name via `aria-label`, `aria-labelledby`, or visible `<label>`
   - **Role:** native HTML role (preferred) or explicit `role` attribute from WAI-ARIA 1.2
   - **Value/State:** programmatically determinable via `aria-checked`, `aria-expanded`, `aria-selected`, etc.
   Ref: https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html

2. **Status messages need to be announced without receiving focus** (SC 4.1.3). When a form submits and shows "3 results found" or "Error: invalid email", screen reader users won't know unless the message is in a live region. Moving focus to every status message would be disruptive, so use:
   - `role="status"` (equivalent to `aria-live="polite"`) for non-urgent updates
   - `role="alert"` (equivalent to `aria-live="assertive"`) for urgent messages like errors
   Ref: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html

3. **Only use valid WAI-ARIA 1.2 attributes.** AI agents frequently hallucinate ARIA attributes like `aria-description` or `aria-tooltip` — these don't exist and are silently ignored by browsers, leaving the user with no information at all.
   Valid roles: https://www.w3.org/TR/wai-aria-1.2/#role_definitions
   Valid states/properties: https://www.w3.org/TR/wai-aria-1.2/#state_prop_def

4. **Prefer semantic HTML over ARIA.** A `<button>` gets keyboard behavior, accessible name, and click handling for free. A `<div role="button">` gets only the label — you still need to implement `tabindex`, `onKeyDown`, and focus styles manually. HTML gives you behavior; ARIA only gives you semantics.

## axe-core Coverage for Principle 4

SC 4.1.2 has the broadest axe-core coverage of any single criterion. Key rules:
- `aria-allowed-attr`, `aria-required-attr`, `aria-valid-attr`, `aria-valid-attr-value`
- `aria-allowed-role`, `aria-roles`
- `button-name`, `input-image-alt`, `link-name`
- `aria-command-name`, `aria-meter-name`, `aria-progressbar-name`, `aria-toggle-field-name`

SC 4.1.3 has NO automated axe-core rules — requires manual screen reader testing.

## Commonly Co-Activated With

Principle 4 is always co-activated. The most common pairings:
- **With GL-2.1 Keyboard** — custom widgets need both ARIA semantics (P4) and keyboard behavior (P2)
- **With GL-1.3 Adaptable** — semantic structure (1.3.1) and programmatic name/role (4.1.2) overlap
- **With GL-3.3 Input Assistance** — form errors need both error identification text (3.3.1) and live region announcements (4.1.3)

## Priority Order

Only one guideline in this principle — always load `GL-4.1-compatible.md`.

## Quick Example: #1 Mistake in This Principle

Status messages that screen readers never announce:

```jsx
{/* ❌ Screen reader won't announce this — it's just a div */}
{success && <div className="toast">Item saved!</div>}

{/* ✅ role="status" makes screen reader announce it automatically */}
{success && <div role="status" className="toast">Item saved!</div>}

{/* ✅ role="alert" for urgent errors */}
{error && <div role="alert" className="toast-error">{error}</div>}
```

See `GL-4.1-compatible.md` for the complete pattern.
