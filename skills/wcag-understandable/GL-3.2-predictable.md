---
name: gl-3-2-predictable
applyTo: "**/*.tsx, **/*.jsx, **/*.js, **/*nav*, **/*header*, **/*layout*, **/*form*, **/*select*"
description: "WCAG 2.2 Guideline 3.2 — Predictable. USE THIS SKILL whenever you build: navigation that repeats across pages, select/radio elements that trigger page changes on selection, focus handlers that cause context changes, or help/support links. Includes ★ SC 3.2.6 Consistent Help (new in WCAG 2.2). If your nav bar, footer, or help link appear on multiple pages — this skill tells you how to keep them consistent. Also covers unexpected focus changes and auto-submit on input."
globs:
  - "**/*.tsx"
  - "**/*.jsx"
  - "**/*.js"
  - "**/*nav*"
  - "**/*header*"
  - "**/*layout*"
  - "**/*form*"
tags:
  - accessibility
  - wcag22
  - gl-3-2
---

# Guideline 3.2 — Predictable

**Principle:** 3 — Understandable
**Source:** https://www.w3.org/TR/WCAG22/#predictable
**SC in this guideline:** 6 (3 A, 2 AA, 1 AAA)
**axe-core coverage:** 0 automated, 0 partial, 6 manual-only

---

## Quick Reference — Level A + AA Criteria

| SC | Name | Level | Test Type | axe-core |
|---|---|---|---|---|
| 3.2.1 | On Focus | A | Manual | — |
| 3.2.2 | On Input | A | Manual | — |
| 3.2.3 | Consistent Navigation | AA | Manual | — |
| 3.2.4 | Consistent Identification | AA | Manual | — |
| 3.2.6 | Consistent Help | A | Manual | — |

---

## SC 3.2.1 — On Focus

**Level:** A
**Applies to:** all focusable elements
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/on-focus.html

### Requirement

Receiving focus on any component must not trigger a change of context (page navigation, form submission, new window, significant DOM change that moves focus). Context can change only after an explicit user action (click, Enter).

### Do This ✅

```jsx
{/* ✅ Action on explicit click, not on focus */}
<button onClick={handleSubmit}>Submit</button>

{/* ✅ Focus opens dropdown options but doesn't navigate */}
<select onFocus={() => setHighlighted(true)} onChange={handleSelection}>
  <option>Choose...</option>
</select>
```

### Don't Do This ❌ (Anti-Patterns)

```jsx
{/* ❌ Navigation on focus — disorienting for keyboard users */}
<a href="/dashboard" onFocus={() => navigate('/dashboard')}>Dashboard</a>

{/* ❌ Auto-submit on focus */}
<input onFocus={() => form.submit()} />
```

### axe-core Automation

- **No axe-core coverage.** Requires manual keyboard navigation testing.

### Manual Test Steps

1. Tab through every focusable element
2. Verify no page navigation, popup, or form submission occurs on focus alone
3. **Pass criterion:** Focus never triggers context changes
4. **Fail criterion:** Any element triggers navigation/submission on focus

---

## SC 3.2.2 — On Input

**Level:** A
**Applies to:** form controls (select, radio buttons, checkboxes, text inputs)
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/on-input.html

### Requirement

Changing the value of a form control must not automatically cause a change of context unless the user has been advised beforehand. Specifically: selecting a `<select>` option, checking a checkbox, or typing in a field must not navigate or submit without warning.

### Do This ✅

```jsx
{/* ✅ Select changes filter — same page, no context change */}
<label htmlFor="sort">Sort by:</label>
<select id="sort" onChange={(e) => setSortOrder(e.target.value)}>
  <option value="date">Date</option>
  <option value="name">Name</option>
</select>

{/* ✅ If select DOES navigate, warn the user */}
<label htmlFor="lang">Language (will reload page):</label>
<select id="lang" onChange={(e) => changeLanguage(e.target.value)}>
  <option value="en">English</option>
  <option value="it">Italiano</option>
</select>
```

### Don't Do This ❌ (Anti-Patterns)

```jsx
{/* ❌ Select navigates without warning */}
<select onChange={(e) => window.location.href = e.target.value}>
  <option value="/en">English</option>
  <option value="/it">Italiano</option>
</select>
```

### axe-core Automation

- **No axe-core coverage.** Behavioral testing required.

### Manual Test Steps

1. Change values in all form controls (selects, checkboxes, radio buttons)
2. Verify no unexpected navigation, popup, or form submission
3. **Pass criterion:** Input changes cause only expected same-page updates
4. **Fail criterion:** Any input change auto-navigates or auto-submits without warning

---

## SC 3.2.3 — Consistent Navigation

**Level:** AA
**Applies to:** site-wide navigation menus, headers
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html

### Requirement

Navigation menus that appear on multiple pages must appear in the same relative order each time. Individual items can be added/removed, but the relative order of remaining items must be consistent.

### Do This ✅

Use a shared layout component with consistent navigation across all pages.

```jsx
{/* ✅ Same navigation order on every page */}
<nav aria-label="Main navigation">
  <a href="/">Home</a>
  <a href="/products">Products</a>
  <a href="/about">About</a>
  <a href="/contact">Contact</a>
</nav>
```

### axe-core Automation

- **No axe-core coverage.** Cross-page consistency requires multi-page testing.

### Manual Test Steps

1. Visit multiple pages and compare navigation order
2. **Pass criterion:** Navigation items appear in consistent order
3. **Fail criterion:** Navigation order changes between pages

---

## SC 3.2.4 — Consistent Identification

**Level:** AA
**Applies to:** repeated components across pages (search, login, help)
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/consistent-identification.html

### Requirement

Components with the same functionality must be identified consistently across pages. A search box should always be labeled "Search", not "Search" on one page and "Find" on another.

### Do This ✅

Use shared components and consistent labeling across the application.

### axe-core Automation

- **No axe-core coverage.** Cross-page label consistency requires manual review.

---

## SC 3.2.6 — Consistent Help

**Level:** A
**Applies to:** pages with help mechanisms (support links, chat, FAQ, contact info)
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html
**★ New in WCAG 2.2**

### Requirement

If a page within a set of pages provides any of these help mechanisms, they must appear in the same relative order on each page: human contact details, human contact mechanism (chat, form), self-help option (FAQ), automated contact mechanism (chatbot).

### Do This ✅

1. Place help links in a consistent location (e.g., always in footer)
2. Use the same order across all pages
3. Keep help accessible from every page

```jsx
{/* ✅ Consistent footer help section on every page */}
<footer>
  <nav aria-label="Help">
    <a href="/faq">FAQ</a>
    <a href="/contact">Contact Support</a>
    <a href="tel:+1234567890">Call us: 123-456-7890</a>
  </nav>
</footer>
```

### Don't Do This ❌ (Anti-Patterns)

```jsx
{/* ❌ Help link in footer on page A, in header on page B, absent on page C */}
```

### axe-core Automation

- **No axe-core coverage.** Cross-page structural consistency.

### Manual Test Steps

1. Visit multiple pages — locate help mechanisms on each
2. Verify help appears in the same relative location and order
3. **Pass criterion:** Help is consistently positioned across pages
4. **Fail criterion:** Help location or order varies between pages

---

## Level AAA Criteria (Optional)

> **AAA Notice:** Apply only when explicitly requested.

### SC 3.2.5 — Change on Request (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/change-on-request.html
Context changes are initiated only by user request, or a mechanism to turn off such changes is available.
