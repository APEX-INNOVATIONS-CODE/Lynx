---
name: gl-2-4-navigable
applyTo: "**/*.html, **/*.tsx, **/*.jsx, **/*.css, **/*.scss, **/*nav*, **/*header*, **/*layout*, **/*page*, **/*route*"
description: "WCAG 2.2 Guideline 2.4 — Navigable. USE THIS SKILL whenever you work with: skip links, page titles, focus order, focus visible styles (:focus-visible), heading hierarchy (h1-h6), link purpose, breadcrumbs, or sticky/fixed headers that may obscure focused elements. Includes ★ SC 2.4.11 Focus Not Obscured (new in WCAG 2.2). If you're building a page layout, a navigation bar, setting CSS outlines, or adding headings — this skill applies."
globs:
  - "**/*.html"
  - "**/*.tsx"
  - "**/*.jsx"
  - "**/*.css"
  - "**/*.scss"
  - "**/*nav*"
  - "**/*header*"
  - "**/*layout*"
  - "**/*page*"
  - "**/*route*"
tags:
  - accessibility
  - wcag22
  - gl-2-4
---

# Guideline 2.4 — Navigable

**Principle:** 2 — Operable
**Source:** https://www.w3.org/TR/WCAG22/#navigable
**SC in this guideline:** 13 (4 A, 4 AA, 5 AAA)
**axe-core coverage:** 2 automated, 1 partial, 10 manual-only

---

## Quick Reference — Level A + AA Criteria

| SC | Name | Level | Test Type | axe-core |
|---|---|---|---|---|
| 2.4.1 | Bypass Blocks | A | Automated | `bypass` |
| 2.4.2 | Page Titled | A | Automated | `document-title` |
| 2.4.3 | Focus Order | A | Manual | — |
| 2.4.4 | Link Purpose (In Context) | A | Partial | `link-name` |
| 2.4.5 | Multiple Ways | AA | Manual | — |
| 2.4.6 | Headings and Labels | AA | Manual | — |
| 2.4.7 | Focus Visible | AA | Manual | — |
| 2.4.11 | Focus Not Obscured (Minimum) | AA | Manual | — |

---

## SC 2.4.1 — Bypass Blocks

**Level:** A
**Applies to:** every page with repeated content (navigation headers, sidebars)
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html

### Requirement

Provide a mechanism to bypass blocks of content that are repeated on multiple pages. The most common technique is a "Skip to main content" link.

### Do This ✅

1. Add a skip link as the first focusable element on every page
2. Use landmark regions (`<main>`, `<nav>`, `<aside>`) for screen reader navigation

```html
<body>
  <a href="#main-content" class="skip-link">Skip to main content</a>
  <header>
    <nav aria-label="Main navigation">...</nav>
  </header>
  <main id="main-content">
    <h1>Page Title</h1>
    ...
  </main>
</body>
```

```css
.skip-link {
  position: absolute;
  left: -9999px;
  top: auto;
  z-index: 1000;
}
.skip-link:focus {
  position: fixed;
  top: 0;
  left: 0;
  padding: 0.5rem 1rem;
  background: #000;
  color: #fff;
  z-index: 1000;
}
```

### Don't Do This ❌ (Anti-Patterns)

```html
<!-- ❌ Skip link with broken target -->
<a href="#content">Skip</a>
<!-- ... but no element with id="content" exists -->

<!-- ❌ No skip link and no landmarks -->
<body>
  <div class="header">...</div>
  <div class="content">...</div>
</body>
```

### axe-core Automation

- **Rule ID:** `bypass`
- **What it catches:** Missing `<main>` landmark or skip link
- **What it misses:** Non-functional skip links (target doesn't exist or focus doesn't move)

### Manual Test Steps

1. Press Tab on page load — skip link should appear
2. Activate skip link — focus must move to main content area
3. **Pass criterion:** First Tab reveals skip link; activation moves focus past repeated content
4. **Fail criterion:** No skip link, non-functional skip link, or no landmarks

---

## SC 2.4.2 — Page Titled

**Level:** A
**Applies to:** every page/view
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html

### Requirement

Every page must have a descriptive `<title>` that identifies the page topic or purpose. In SPAs, update the document title on route changes.

### Do This ✅

```html
<!-- Static page -->
<title>Shopping Cart — Acme Store</title>

<!-- SPA: update on route change -->
```

```jsx
// React with react-router
useEffect(() => {
  document.title = `${pageTitle} — Acme Store`;
}, [pageTitle]);
```

### Don't Do This ❌ (Anti-Patterns)

```html
<!-- ❌ Same title on every page -->
<title>Acme Store</title>

<!-- ❌ No title -->
<title></title>
```

### axe-core Automation

- **Rule ID:** `document-title`
- **What it catches:** Missing or empty `<title>` element
- **What it misses:** Non-descriptive titles, titles not updated in SPAs

---

## SC 2.4.3 — Focus Order

**Level:** A
**Applies to:** all interactive elements, modals, dynamic content
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html

### Requirement

When content can be navigated sequentially, focusable components must receive focus in an order that preserves meaning and operability. Do not use positive `tabindex` values.

### Do This ✅

1. Let DOM order determine focus order — arrange source code logically
2. For modals: trap focus within, return focus to trigger on close
3. Never use `tabindex` > 0

```jsx
{/* ✅ Focus returns to trigger after modal closes */}
function openModal() {
  triggerRef.current = document.activeElement;
  setIsOpen(true);
}
function closeModal() {
  setIsOpen(false);
  triggerRef.current?.focus();
}
```

### Don't Do This ❌ (Anti-Patterns)

```html
<!-- ❌ Positive tabindex disrupts natural order -->
<input tabindex="3" />
<input tabindex="1" />
<input tabindex="2" />
```

### axe-core Automation

- **No axe-core coverage for focus order.** `tabindex` rule exists but doesn't test order logic.

### Manual Test Steps

1. Tab through the entire page — verify focus moves in a logical order
2. Open a modal — verify focus is trapped within and returns on close
3. **Pass criterion:** Focus order matches reading/interaction order
4. **Fail criterion:** Focus jumps unexpectedly or doesn't return from modals

---

## SC 2.4.4 — Link Purpose (In Context)

**Level:** A
**Applies to:** all links
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html

### Requirement

The purpose of each link can be determined from the link text alone, or from the link text together with its programmatically determinable context (surrounding paragraph, list item, table cell, heading).

### Do This ✅

```html
<!-- ✅ Descriptive link text -->
<a href="/pricing">View pricing plans</a>

<!-- ✅ Context from surrounding text -->
<p>Our premium plan includes 24/7 support.
   <a href="/premium">Learn more about premium</a></p>

<!-- ✅ aria-label for icon-only links -->
<a href="/settings" aria-label="Account settings">
  <svg aria-hidden="true"><use href="#icon-gear" /></svg>
</a>
```

### Don't Do This ❌ (Anti-Patterns)

```html
<!-- ❌ Generic link text -->
<a href="/report.pdf">Click here</a>
<a href="/pricing">Learn more</a>
<a href="/settings">Read more</a>

<!-- ❌ Multiple identical "Read more" links on same page -->
<a href="/blog/post-1">Read more</a>
<a href="/blog/post-2">Read more</a>
```

**Why AI makes this mistake:** AI generates "Click here" and "Learn more" links because these phrases dominate training data.

### axe-core Automation

- **Rule ID:** `link-name`
- **What it catches:** Links with no accessible name (empty links, image links without alt)
- **What it misses:** Generic names like "Click here", "Read more" — axe can't evaluate purpose

### Manual Test Steps

1. List all links (NVDA: Insert+F7, or browser link list)
2. For each link, determine if purpose is clear from text + context
3. **Pass criterion:** Every link's purpose is determinable
4. **Fail criterion:** Any link's purpose is ambiguous even with context

---

## SC 2.4.5 — Multiple Ways

**Level:** AA
**Applies to:** site-wide navigation architecture
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/multiple-ways.html

### Requirement

Provide more than one way to locate a page within a set of pages. Examples: site search, sitemap, table of contents, navigation menu.

### axe-core Automation

- **No axe-core coverage.** Structural requirement.

### Manual Test Steps

1. Verify at least two of: navigation menu, search, sitemap, table of contents
2. **Pass criterion:** Multiple navigation methods exist
3. **Fail criterion:** Only one way to find pages

---

## SC 2.4.6 — Headings and Labels

**Level:** AA
**Applies to:** all headings and form labels
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html

### Requirement

Headings and labels must describe the topic or purpose. This is about quality — headings must be meaningful, not just present.

### Do This ✅

```html
<!-- ✅ Descriptive heading -->
<h2>Shipping Options</h2>

<!-- ❌ Non-descriptive -->
<h2>Section 2</h2>
```

### axe-core Automation

- **No axe-core coverage.** Content quality requires human judgment.

---

## SC 2.4.7 — Focus Visible

**Level:** AA
**Applies to:** all focusable elements
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html

### Requirement

All keyboard-operable UI components must have a visible focus indicator.

### Do This ✅

```css
/* ✅ Clear focus indicator */
:focus-visible {
  outline: 2px solid #0056b3;
  outline-offset: 2px;
}
/* Remove default outline only when replacing */
:focus:not(:focus-visible) {
  outline: none;
}
```

### Don't Do This ❌ (Anti-Patterns)

```css
/* ❌ NEVER do this without replacement */
* { outline: none; }
*:focus { outline: 0; }
button:focus { outline: none; box-shadow: none; }
```

**Why AI makes this mistake:** CSS resets and design systems commonly include `outline: none`. AI replicates this without adding `:focus-visible` replacement.

### axe-core Automation

- **No axe-core coverage.** Focus visibility requires visual inspection during keyboard navigation.

### Manual Test Steps

1. Tab through every interactive element
2. Verify each shows a visible focus indicator (outline, border change, or box-shadow)
3. **Pass criterion:** Every focusable element has clearly visible focus
4. **Fail criterion:** Any element receives focus with no visual change

---

## SC 2.4.11 — Focus Not Obscured (Minimum)

**Level:** AA
**Applies to:** pages with sticky headers, fixed footers, cookie banners, chat widgets
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html
**★ New in WCAG 2.2**

### Requirement

When a UI component receives keyboard focus, it must not be entirely hidden by author-created content (sticky headers, fixed position elements, cookie consent banners). At minimum, the focused element must be partially visible.

### Do This ✅

1. Account for sticky/fixed element height when managing scroll position
2. Use `scroll-padding-top` to offset for sticky headers
3. Ensure focus management after DOM changes doesn't move focus behind fixed elements

```css
/* ✅ Account for sticky header when scrolling to anchors/focus */
html {
  scroll-padding-top: 80px; /* height of sticky header */
}

/* ✅ Ensure focused elements aren't behind sticky footer */
main {
  padding-bottom: 80px; /* height of fixed footer/cookie banner */
}
```

### Don't Do This ❌ (Anti-Patterns)

```css
/* ❌ Sticky header that covers focused elements */
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  /* No scroll-padding-top compensation */
}
```

### axe-core Automation

- **No axe-core coverage.** Requires keyboard navigation testing with fixed elements visible.

### Manual Test Steps

1. Tab through page elements with sticky/fixed content present
2. Verify no focused element is completely hidden behind sticky headers, fixed footers, or overlays
3. **Pass criterion:** Focused elements are always at least partially visible
4. **Fail criterion:** Any focused element is fully obscured by fixed/sticky content

---

## Level AAA Criteria (Optional)

> **AAA Notice:** Apply only when explicitly requested.

### SC 2.4.8 — Location (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/location.html
Provide breadcrumbs or other indication of user's location within a set of pages.

### SC 2.4.9 — Link Purpose (Link Only) (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-link-only.html
Link purpose determinable from link text alone (no context needed). Stricter than 2.4.4.

### SC 2.4.10 — Section Headings (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/section-headings.html
Content is organized using section headings.

### SC 2.4.12 — Focus Not Obscured (Enhanced) (AAA) ★

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-enhanced.html
★ New in WCAG 2.2. Focused element is fully visible (not just partially) — no part obscured by author-created content.

### SC 2.4.13 — Focus Appearance (AAA) ★

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html
★ New in WCAG 2.2. Focus indicator must have minimum area (≥ perimeter × 2px) and ≥3:1 contrast change between focused/unfocused states.
