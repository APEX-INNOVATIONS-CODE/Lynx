---
name: gl-1-3-adaptable
applyTo: "**/*.html, **/*.tsx, **/*.jsx, **/*.css, **/*.scss, **/*form*, **/*input*, **/*login*, **/*regist*"
description: "WCAG 2.2 Guideline 1.3 — Adaptable. USE THIS SKILL whenever you work with: semantic HTML structure (headings, lists, tables, landmarks), form field grouping, ARIA roles for structure, autocomplete attributes, data tables, or responsive layouts. Also covers orientation (SC 1.3.4) and input purpose (SC 1.3.5). If you're building a form, a data table, a page layout with headings, or any structured content — this skill applies."
globs:
  - "**/*.html"
  - "**/*.tsx"
  - "**/*.jsx"
  - "**/*.css"
  - "**/*.scss"
  - "**/*form*"
  - "**/*input*"
  - "**/*login*"
tags:
  - accessibility
  - wcag22
  - gl-1-3
---

# Guideline 1.3 — Adaptable

**Principle:** 1 — Perceivable
**Source:** https://www.w3.org/TR/WCAG22/#adaptable
**SC in this guideline:** 6 (3 A, 2 AA, 1 AAA)
**axe-core coverage:** 1 automated, 1 partial, 4 manual-only

---

## Quick Reference — Level A + AA Criteria

| SC | Name | Level | Test Type | axe-core |
|---|---|---|---|---|
| 1.3.1 | Info and Relationships | A | Partial | `aria-required-attr, aria-roles, list, listitem, definition-list, table-*` |
| 1.3.2 | Meaningful Sequence | A | Manual | — |
| 1.3.3 | Sensory Characteristics | A | Manual | — |
| 1.3.4 | Orientation | AA | Manual | — |
| 1.3.5 | Identify Input Purpose | AA | Automated | `autocomplete-valid` |

---

## SC 1.3.1 — Info and Relationships

**Level:** A
**Applies to:** all markup — headings, lists, tables, forms, landmarks, groupings
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html

### Requirement

Information, structure, and relationships conveyed through visual presentation must be programmatically determinable or available in text. Use semantic HTML elements to convey structure rather than relying on visual styling alone.

### Do This ✅

1. Use heading elements (`<h1>`–`<h6>`) in hierarchical order — no skipping levels
2. Use `<ul>`/`<ol>` for lists, `<table>` for tabular data
3. Use `<fieldset>` + `<legend>` to group related form controls
4. Use landmark roles via semantic elements (`<main>`, `<nav>`, `<aside>`, `<header>`, `<footer>`)
5. Associate labels with form controls using `for`/`id`

```jsx
{/* Proper heading hierarchy */}
<main>
  <h1>Product Catalog</h1>
  <section>
    <h2>Electronics</h2>
    <h3>Laptops</h3>
    <ul>
      <li>MacBook Pro — $1,999</li>
      <li>ThinkPad X1 — $1,499</li>
    </ul>
  </section>
</main>

{/* Grouped form controls */}
<fieldset>
  <legend>Shipping Address</legend>
  <label htmlFor="street">Street</label>
  <input id="street" name="street" type="text" autoComplete="street-address" />
  <label htmlFor="city">City</label>
  <input id="city" name="city" type="text" autoComplete="address-level2" />
</fieldset>

{/* Data table with headers */}
<table>
  <caption>Q3 Sales by Region</caption>
  <thead>
    <tr><th scope="col">Region</th><th scope="col">Revenue</th></tr>
  </thead>
  <tbody>
    <tr><td>North</td><td>$1.2M</td></tr>
  </tbody>
</table>
```

### Don't Do This ❌ (Anti-Patterns)

1. Using `<div>` with font-size for headings instead of `<h1>`–`<h6>`
2. Using `<br>` to simulate a list
3. Using `<div>` tables with CSS grid instead of `<table>` for tabular data
4. Skipping heading levels (e.g., `<h1>` followed by `<h4>`)

```jsx
{/* ❌ Fake heading */}
<div style={{ fontSize: '24px', fontWeight: 'bold' }}>Products</div>

{/* ❌ Fake list with line breaks */}
<p>Features:<br/>Fast delivery<br/>Free returns<br/>24/7 support</p>

{/* ❌ Layout table for tabular data */}
<div className="grid grid-cols-3">
  <div className="font-bold">Name</div>
  <div className="font-bold">Price</div>
  <div>Widget</div>
  <div>$9.99</div>
</div>
```

**Why AI makes this mistake:** AI prioritizes visual appearance (CSS classes like `text-xl font-bold`) over semantic meaning. Utility-first CSS frameworks like Tailwind reinforce this pattern.

### axe-core Automation

- **Rule IDs:** `aria-required-attr`, `aria-roles`, `list`, `listitem`, `definition-list`, `table-duplicate-name`, `th-has-data-cells`, `td-has-header`
- **What it catches:** Missing required ARIA attributes, invalid roles, list structure violations, table header issues
- **What it misses:** Fake headings via CSS, missing `<fieldset>`/`<legend>`, heading hierarchy skips, semantic appropriateness

### Manual Test Steps

1. Navigate the page using a screen reader's heading list (e.g., NVDA: Insert+F7) — verify all visual headings appear and hierarchy is correct
2. Navigate using landmark list — verify `<main>`, `<nav>`, etc. are present
3. Check form groups — verify related fields are grouped with `<fieldset>`/`<legend>`
4. Check tables — verify headers are associated with data cells
5. **Pass criterion:** All visual structure is conveyed programmatically
6. **Fail criterion:** Any visual heading, list, table, or grouping lacks semantic markup

### Dependencies

- Required with: SC 4.1.2 (custom widgets need proper roles from 1.3.1)
- Cross-ref: SC 2.4.6 (headings and labels must be descriptive)
- Cross-ref: SC 2.4.1 (landmark regions enable bypass blocks)

---

## SC 1.3.2 — Meaningful Sequence

**Level:** A
**Applies to:** layouts with CSS grid/flex, absolute positioning, `order` property
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html

### Requirement

When the order of content affects its meaning, the correct reading sequence must be programmatically determinable. DOM order must match visual order.

### Do This ✅

1. Ensure DOM order matches visual reading order
2. If using CSS `order`, `flex-direction: row-reverse`, or absolute positioning, verify screen reader order still makes sense

```html
<!-- ✅ DOM order matches visual order -->
<article>
  <h2>Breaking News</h2>
  <p>Article content here...</p>
  <footer>Published: 2024-01-15</footer>
</article>
```

### Don't Do This ❌ (Anti-Patterns)

```css
/* ❌ Visual order differs from DOM order */
.sidebar { order: -1; } /* Sidebar appears first visually but last in DOM */
```

### axe-core Automation

- **No axe-core coverage.** CSS reordering detection requires manual testing.

### Manual Test Steps

1. Tab through the page — verify focus order matches visual order
2. Read with screen reader — verify content order makes sense
3. **Pass criterion:** Content is read in meaningful order regardless of visual layout
4. **Fail criterion:** CSS reordering causes confusing screen reader or tab order

### Dependencies

- Cross-ref: SC 2.4.3 (Focus Order — related but about focusable elements specifically)

---

## SC 1.3.3 — Sensory Characteristics

**Level:** A
**Applies to:** instructions, error messages, UI guidance
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/sensory-characteristics.html

### Requirement

Instructions for understanding and operating content must not rely solely on sensory characteristics like shape, color, size, visual location, orientation, or sound.

### Do This ✅

```html
<!-- ✅ Uses text label, not just position/shape -->
<p>Click the <strong>Submit</strong> button below the form to continue.</p>

<!-- ❌ Relies on position only -->
<p>Click the button on the right to continue.</p>

<!-- ❌ Relies on color only -->
<p>Fields marked in red are required.</p>
<!-- ✅ Better -->
<p>Required fields are marked with an asterisk (*).</p>
```

### axe-core Automation

- **No axe-core coverage.** Content analysis required.

### Manual Test Steps

1. Review all instructional text for references to shape, color, size, or position alone
2. **Pass criterion:** All instructions use at least one non-sensory identifier (name, text label)
3. **Fail criterion:** Any instruction relies solely on sensory characteristics

---

## SC 1.3.4 — Orientation

**Level:** AA
**Applies to:** CSS, viewport, layout
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/orientation.html

### Requirement

Content must not restrict its view and operation to a single display orientation (portrait or landscape) unless a specific orientation is essential.

### Do This ✅

1. Do not use CSS or JavaScript to lock orientation
2. Test that layout works in both portrait and landscape

```css
/* ❌ Never do this unless essential (e.g., piano app) */
@media (orientation: portrait) {
  .app { display: none; }
  .rotate-message { display: block; }
}
```

### axe-core Automation

- **No axe-core coverage.** Manual device rotation testing required.

### Manual Test Steps

1. View content in portrait mode — verify it functions
2. Rotate to landscape — verify it functions
3. **Pass criterion:** Content works in both orientations
4. **Fail criterion:** Content is restricted to one orientation without essential reason

---

## SC 1.3.5 — Identify Input Purpose

**Level:** AA
**Applies to:** form inputs that collect personal information
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html

### Requirement

Form fields that collect user personal information (name, email, address, phone, etc.) must have an `autocomplete` attribute with the appropriate value from the HTML spec.

### Do This ✅

1. Add `autocomplete` to every form field collecting personal data
2. Use exact values from the HTML specification

```html
<form>
  <label for="fname">First name</label>
  <input id="fname" name="fname" type="text" autocomplete="given-name" />

  <label for="lname">Last name</label>
  <input id="lname" name="lname" type="text" autocomplete="family-name" />

  <label for="email">Email</label>
  <input id="email" name="email" type="email" autocomplete="email" />

  <label for="tel">Phone</label>
  <input id="tel" name="tel" type="tel" autocomplete="tel" />

  <label for="street">Street address</label>
  <input id="street" name="street" type="text" autocomplete="street-address" />
</form>
```

### Don't Do This ❌ (Anti-Patterns)

```html
<!-- ❌ Missing autocomplete on personal data fields -->
<input name="email" type="email" />

<!-- ❌ Wrong autocomplete value -->
<input name="phone" type="tel" autocomplete="phone" />
<!-- ✅ Correct: autocomplete="tel" -->
```

**Why AI makes this mistake:** AI frequently omits `autocomplete` or uses incorrect values. The valid value list is specific (e.g., `tel` not `phone`, `given-name` not `first-name`).

### axe-core Automation

- **Rule ID:** `autocomplete-valid`
- **What it catches:** Invalid `autocomplete` attribute values
- **What it misses:** Missing `autocomplete` entirely (no flag), wrong but valid value for the field type

### Manual Test Steps

1. Identify all form fields collecting personal information
2. Verify each has an `autocomplete` attribute with the correct value
3. Test with browser autofill — verify fields populate correctly
4. **Pass criterion:** All personal data fields have correct `autocomplete` values
5. **Fail criterion:** Missing or incorrect `autocomplete` on personal data fields

### Dependencies

- Cross-ref: SC 3.3.2 (Labels or Instructions — autocomplete supplements labels)

---

## Level AAA Criteria (Optional)

> **AAA Notice:** The following criteria are Level AAA and are NOT required for
> legal conformance (EAA, ADA, EN 301 549). Apply them only when the user
> explicitly requests AAA conformance.

### SC 1.3.6 — Identify Purpose (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/identify-purpose.html
The purpose of all UI components, icons, and regions can be programmatically determined. This extends 1.3.5 to all UI elements (not just form inputs). Use ARIA landmarks, `role`, and semantic HTML consistently.
