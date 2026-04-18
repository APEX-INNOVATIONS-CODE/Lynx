---
name: gl-1-1-text-alternatives
applyTo: "**/*.html, **/*.tsx, **/*.jsx, **/*.vue, **/*.svelte"
description: "WCAG 2.2 Guideline 1.1 — Text Alternatives. USE THIS SKILL whenever you add or modify: <img>, <svg>, <picture>, <input type='image'>, icon fonts, CSS background images, or any non-text content that conveys meaning. If you see an image tag without alt text, an SVG without an accessible name, or a decorative image missing alt='' — this skill tells you exactly what to do. Also use when reviewing existing code for missing alt text."
globs:
  - "**/*.html"
  - "**/*.tsx"
  - "**/*.jsx"
  - "**/*.vue"
  - "**/*.svelte"
tags:
  - accessibility
  - wcag22
  - gl-1-1
---

# Guideline 1.1 — Text Alternatives

**Principle:** 1 — Perceivable
**Source:** https://www.w3.org/TR/WCAG22/#text-alternatives
**SC in this guideline:** 1 (1 A, 0 AA, 0 AAA)
**axe-core coverage:** 0 fully automated, 1 partial, 0 manual-only

---

## Quick Reference — Level A + AA Criteria

| SC | Name | Level | Test Type | axe-core |
|---|---|---|---|---|
| 1.1.1 | Non-text Content | A | Partial | `image-alt, input-image-alt, object-alt, role-img-alt, svg-img-alt` |

---

## SC 1.1.1 — Non-text Content

**Level:** A
**Applies to:** images, icons, SVGs, `<input type="image">`, `<canvas>`, `<object>`, image maps, decorative graphics
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html

### Requirement

Every non-text element that conveys information must have a text alternative that serves the equivalent purpose. Decorative images must be hidden from assistive technologies. CAPTCHAs must provide alternative forms.

### Do This ✅

1. Add descriptive `alt` to every informative `<img>`:
2. Use empty `alt=""` for decorative images (NOT omit alt entirely):
3. For SVG icons that convey meaning, use `role="img"` + `aria-label`:
4. For `<input type="image">`, add `alt` describing the action:
5. For complex images (charts, diagrams), use `aria-describedby` linking to a longer description:

```jsx
{/* Informative image */}
<img src="/logo.png" alt="Acme Corp logo" />

{/* Decorative image — hidden from AT */}
<img src="/decorative-border.png" alt="" />

{/* SVG icon with meaning */}
<svg role="img" aria-label="Warning: connection lost" focusable="false">
  <use href="#icon-warning" />
</svg>

{/* Inline decorative SVG — hidden from AT */}
<svg aria-hidden="true" focusable="false">
  <use href="#icon-decorative-swirl" />
</svg>

{/* Input image */}
<input type="image" src="/search-icon.png" alt="Search" />

{/* Complex image with long description */}
<figure>
  <img src="/sales-chart.png" alt="Q3 sales chart showing 15% growth" aria-describedby="chart-desc" />
  <figcaption id="chart-desc">
    Monthly breakdown: July $120k, August $135k, September $138k.
    Year-over-year growth of 15%.
  </figcaption>
</figure>
```

### Don't Do This ❌ (Anti-Patterns)

1. **Missing alt entirely** — screen reader reads the filename:
2. **Redundant alt** — repeating "image of" or "picture of":
3. **Using `alt` on decorative images** — adds noise for screen reader users:
4. **Using `aria-hidden="true"` on informative images** — hides content:
5. **Empty alt on informative images** — silences meaningful content:

```jsx
{/* ❌ Missing alt — SR reads "banner dash final dot jpg" */}
<img src="/banner-final.jpg" />

{/* ❌ Redundant — SR says "Image of a sunset over mountains" */}
<img src="/sunset.jpg" alt="Image of a sunset over mountains" />
{/* ✅ Better: "Sunset over Rocky Mountains from Trail Ridge Road" */}

{/* ❌ Decorative with descriptive alt — SR announces unnecessary info */}
<img src="/divider.png" alt="Horizontal line divider" />
{/* ✅ Correct: alt="" for decorative */}

{/* ❌ Informative icon hidden from AT */}
<svg aria-hidden="true"><use href="#icon-error" /></svg>
<span>Form has errors</span>
{/* If the icon adds no info beyond the text, aria-hidden is fine.
    But if the icon IS the only indicator, this fails. */}
```

**Why AI makes this mistake:** Training data frequently omits `alt` attributes or includes generic placeholder text like "image". AI also struggles to determine whether an image is decorative vs informative without visual context.

### axe-core Automation

- **Rule IDs:** `image-alt`, `input-image-alt`, `object-alt`, `role-img-alt`, `svg-img-alt`
- **What it catches:** Missing `alt` on `<img>`, missing `alt` on `<input type="image">`, missing text alternative on `<object>`, missing accessible name on `role="img"` elements, missing title/label on `<svg>`
- **What it misses:** Quality of alt text (e.g., "image123" passes axe but fails the spirit of 1.1.1), decorative images that should have `alt=""` but have descriptive alt (false pass), CSS background images with no alternative, `<canvas>` content
- **Run:** `npx axe-core --rules image-alt,input-image-alt,object-alt,role-img-alt,svg-img-alt`

### Manual Test Steps

1. Identify all non-text content on the page (images, icons, SVGs, canvas, objects)
2. For each informative element: verify the text alternative conveys the same information or purpose
3. For each decorative element: verify it uses `alt=""` or `aria-hidden="true"` (no extra announcements in screen reader)
4. For each functional image (e.g., search icon button): verify the alt describes the function, not the image
5. **Pass criterion:** Every informative non-text element has a meaningful, equivalent text alternative; every decorative element is hidden from AT
6. **Fail criterion:** Any informative image lacks alt, has empty/generic alt, or any decorative image is announced by screen readers

### Dependencies

- Required with: SC 4.1.2 (images inside interactive elements inherit or contribute to the accessible name)
- Cross-ref: SC 1.4.5 (Images of Text — prefer real text over images of text)
- Cross-ref: SC 1.4.11 (Non-text Contrast — UI icons need 3:1 contrast)
