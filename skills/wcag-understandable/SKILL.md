---
name: wcag-understandable
applyTo: "**/*.html, **/*.tsx, **/*.jsx, **/*form*, **/*input*, **/*login*, **/*auth*, **/*nav*, **/*layout*"
description: "WCAG 2.2 Understandable — how to make forms, error handling, navigation patterns, and authentication accessible. USE THIS SKILL whenever you work with: form validation, error messages, labels, login/signup pages, CAPTCHA, multi-step wizards, consistent navigation, help links, or lang attributes. If you're building a form, a login page, an error state, or a multi-page layout with navigation — this skill applies."
globs:
  - "**/*.html"
  - "**/*.tsx"
  - "**/*.jsx"
  - "**/*form*"
  - "**/*input*"
  - "**/*login*"
  - "**/*auth*"
  - "**/*nav*"
  - "**/*layout*"
tags:
  - accessibility
  - wcag22
  - understandable
---

# WCAG 2.2 — Principle 3: Understandable

**Definition:** Information and the operation of the user interface must be understandable.
Source: https://www.w3.org/TR/WCAG22/#understandable
**Guidelines in this principle:** 3
**Success Criteria:** 7 Level A, 6 Level AA, 8 Level AAA (21 total)

---

## When This Skill Activates

This skill applies when the agent is working on files matching:
- `**/*.html` — language attributes, page structure
- `**/*.tsx, **/*.jsx` — form components, error handling, navigation
- `**/*form*, **/*input*` — validation, labels, error messages, redundant entry
- `**/*login*, **/*auth*` — accessible authentication (new in 2.2)
- `**/*nav*, **/*layout*` — consistent navigation, consistent help

## Guidelines Index

| # | Guideline | File | SC Count | Key SC (A+AA) | Load When |
|---|---|---|---|---|---|
| 3.1 | Readable | `GL-3.1-readable.md` | 6 | 3.1.1, 3.1.2 | `<html lang>`, multilingual content, abbreviations |
| 3.2 | Predictable | `GL-3.2-predictable.md` | 6 | 3.2.1–3.2.4, 3.2.6★ | Navigation, layout, help links, context changes |
| 3.3 | Input Assistance | `GL-3.3-input-assistance.md` | 9 | 3.3.1–3.3.4, 3.3.7★, 3.3.8★ | Form validation, error handling, login, CAPTCHA |

## Cross-Guideline Rules for Principle 3

These rules apply whenever ANY guideline in this principle is active:

1. **Every page needs a language declaration** (SC 3.1.1). Use `<html lang="xx">` with a valid BCP 47 tag. Screen readers use this to select the correct speech synthesizer — without it, an Italian screen reader might try to pronounce English text with Italian phonetics, making it unintelligible. Ref: https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html
2. **No context changes on focus or input** (SC 3.2.1, 3.2.2). Navigating to a dropdown shouldn't submit a form or open a new page. Users with cognitive disabilities rely on predictable behavior, and screen reader users can accidentally trigger focus events while exploring. Ref: https://www.w3.org/WAI/WCAG22/Understanding/on-focus.html
3. **Every form error needs to be identified in text** (SC 3.3.1). A red border alone doesn't tell a colorblind user or screen reader user what went wrong. Describe the error and which field caused it, using `aria-invalid` + `aria-describedby` to connect the message. Ref: https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html
4. **Help mechanisms need to be in a consistent location** (SC 3.2.6★, new in 2.2). Users with cognitive disabilities build spatial memory for where to find help. If the chat button moves around between pages, they have to re-learn the interface every time. Ref: https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html
5. **Don't require re-entry of previously provided information** (SC 3.3.7★, new in 2.2). Typing the same address twice in a checkout flow is annoying for everyone and a real barrier for users with motor or cognitive disabilities. Auto-populate or offer "same as" checkbox. Ref: https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html
6. **Authentication can't require cognitive function tests** (SC 3.3.8★, new in 2.2). CAPTCHAs and "select all traffic lights" puzzles block users with cognitive and visual disabilities. Support password managers (`autocomplete="current-password"`), allow paste, offer passkey/biometric alternatives. Ref: https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html

## Commonly Co-Activated Guidelines

When working on **form components**, load together:
- `GL-3.3-input-assistance` + `GL-3.2-predictable` because forms need error handling (SC 3.3.1, 3.3.3) and predictable behavior on input change (SC 3.2.2)

When working on **multi-step wizards or checkout flows**, load:
- `GL-3.3-input-assistance` (SC 3.3.7★ redundant entry, SC 3.3.4 error prevention) + `GL-3.2-predictable` (SC 3.2.6★ consistent help)

When working on **login/authentication pages**, load:
- `GL-3.3-input-assistance` (SC 3.3.8★ accessible authentication) + check `GL-1.1-text-alternatives` if CAPTCHA images are present

## Priority Order

When context window is limited, load guidelines in this order:
1. **GL-3.3 Input Assistance** — highest SC count (9), contains 3 new-in-2.2 criteria, covers all form validation
2. **GL-3.2 Predictable** — consistent navigation and help, context changes
3. **GL-3.1 Readable** — language declaration (usually a one-time setup)

## Quick Example: #1 Mistake in This Principle

Placeholder used as the only label:

```jsx
{/* ❌ Placeholder disappears on typing, screen readers may ignore it */}
<input type="email" placeholder="Email address" />

{/* ✅ Visible label always present, placeholder is supplementary */}
<label htmlFor="email">Email address</label>
<input id="email" type="email" placeholder="you@example.com" autoComplete="email" />
```

See `anti-patterns/anti-patterns.md` (Anti-Pattern 3.1) for the full breakdown.
