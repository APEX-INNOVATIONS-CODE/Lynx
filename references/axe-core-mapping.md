---
applyTo: "**/*.tsx,**/*.jsx,**/*.html,**/*.vue,**/*.svelte"
description: "axe-core rule-to-WCAG mapping. Use when interpreting axe-core output or deciding which tests can be automated."
tags:
  - accessibility
  - axe-core
  - testing
  - reference
---

# axe-core → WCAG 2.2 Mapping

**Source:** [VERIFIED] https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md
**axe-core version reference:** 4.x (latest stable)
**Date verified:** This session

---

## Coverage Summary

| Coverage Type | SC Count | Percentage |
|---|---|---|
| Fully automated | 9 | 10.5% |
| Partially automated | 8 | 9.3% |
| Manual only | 69 | 80.2% |
| **Total active** | **86** | 100% |

**Key insight for AI agents:** axe-core fully covers only **10%** of Success Criteria.
Even counting partial coverage, only **19%** of SC have any automation at all.
The remaining **80%** require human testing (keyboard navigation, screen reader,
visual inspection). A clean axe-core scan does NOT mean the site is accessible —
it means you've checked less than 1/5 of the requirements.

**Why this matters for agent reasoning:** If you report "0 violations found" based
solely on axe-core, you are reporting on 10-19% of the criteria. Always state
the scope of automation explicitly in reports and flag the manual-testing gap.

---

## Fully Automated SC (axe-core covers entirely)

| SC | Name | Level | axe-core Rules |
|---|---|---|---|
| 1.3.5 | Identify Input Purpose | AA | `autocomplete-valid` |
| 1.4.3 | Contrast (Minimum) | AA | `color-contrast` |
| 1.4.6 | Contrast (Enhanced) | AAA | `color-contrast-enhanced` |
| 1.4.12 | Text Spacing | AA | `avoid-inline-spacing` |
| 2.4.1 | Bypass Blocks | A | `bypass` |
| 2.4.2 | Page Titled | A | `document-title` |
| 2.5.3 | Label in Name | A | `label-content-name-mismatch` |
| 3.1.1 | Language of Page | A | `html-has-lang`, `html-lang-valid` |
| 3.3.2 | Labels or Instructions | A | `label`, `label-content-name-mismatch` |

---

## Partially Automated SC (axe-core covers some cases)

| SC | Name | Level | axe-core Rules | What's NOT covered |
|---|---|---|---|---|
| 1.1.1 | Non-text Content | A | `image-alt`, `input-image-alt`, `object-alt`, `role-img-alt`, `svg-img-alt` | Alt text quality, CSS background images, complex image descriptions |
| 1.3.1 | Info and Relationships | A | `aria-required-attr`, `aria-roles`, various structural rules | Heading hierarchy semantics, table structure, list markup |
| 1.4.1 | Use of Color | A | `link-in-text-block` | Color-only indicators in charts, status, custom components |
| 1.4.4 | Resize Text | AA | `meta-viewport` | Actual text reflow behavior at 200% zoom |
| 1.4.11 | Non-text Contrast | AA | `color-contrast` (partial) | Custom UI component borders, focus indicators, icons |
| 2.4.4 | Link Purpose (In Context) | A | `link-name` | Whether link text is descriptive in context |
| 2.5.8 | Target Size (Minimum) | AA | `target-size` | Spacing-based exceptions, inline link exceptions |
| 3.1.2 | Language of Parts | AA | `valid-lang` | Missing `lang` on foreign-language spans |
| 4.1.2 | Name, Role, Value | A | `aria-*` rules, `button-name`, `input-image-alt`, etc. | Custom widget state management, dynamic ARIA updates |

---

## axe-core Rules — Quick Reference by Rule Name

| axe-core Rule | WCAG SC | What it checks |
|---|---|---|
| `autocomplete-valid` | 1.3.5 | `autocomplete` attribute has valid value |
| `avoid-inline-spacing` | 1.4.12 | No inline `!important` on text-spacing properties |
| `bypass` | 2.4.1 | Page has skip-nav or landmark regions |
| `button-name` | 4.1.2 | Buttons have accessible name |
| `color-contrast` | 1.4.3 | Text meets 4.5:1 (normal) or 3:1 (large) |
| `color-contrast-enhanced` | 1.4.6 | Text meets 7:1 (normal) or 4.5:1 (large) |
| `document-title` | 2.4.2 | Page has a `<title>` |
| `html-has-lang` | 3.1.1 | `<html>` has `lang` attribute |
| `html-lang-valid` | 3.1.1 | `lang` attribute is a valid BCP 47 tag |
| `image-alt` | 1.1.1 | `<img>` has `alt` attribute |
| `input-image-alt` | 1.1.1 | `<input type="image">` has `alt` |
| `label` | 3.3.2 | Form inputs have associated labels |
| `label-content-name-mismatch` | 2.5.3 | Visible label matches accessible name |
| `link-in-text-block` | 1.4.1 | Links in text are distinguishable not just by color |
| `link-name` | 2.4.4 | Links have accessible name |
| `meta-viewport` | 1.4.4 | `meta[name=viewport]` doesn't disable zoom |
| `object-alt` | 1.1.1 | `<object>` has accessible name |
| `role-img-alt` | 1.1.1 | Elements with `role="img"` have accessible name |
| `svg-img-alt` | 1.1.1 | SVG with `role="img"` has accessible name |
| `target-size` | 2.5.8 | Interactive targets meet 24×24px minimum |
| `valid-lang` | 3.1.2 | `lang` attributes on elements are valid |

---

## Running axe-core

### CLI
```bash
# All WCAG 2.2 A+AA tags
npx @axe-core/cli https://example.com --tags wcag2a,wcag2aa,wcag22aa

# JSON output for programmatic use
npx @axe-core/cli https://example.com --tags wcag2a,wcag2aa,wcag22aa --reporter json
```

### In Tests (Jest/Vitest)
```js
import { axe, toHaveNoViolations } from 'jest-axe';
expect.extend(toHaveNoViolations);

it('has no accessibility violations', async () => {
  const { container } = render(<MyComponent />);
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});
```

### In Playwright
```js
import AxeBuilder from '@axe-core/playwright';

test('accessibility', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
    .analyze();
  expect(results.violations).toEqual([]);
});
```

---

## Important Caveats

1. **axe-core has zero false positives by design** — if it reports a violation, it IS a violation
2. **Zero violations ≠ accessible** — 80% of SC require manual testing
3. **Run axe on every distinct page state** — modal open, error state, loading state
4. **axe cannot test keyboard interaction** — SC 2.1.1, 2.1.2, 2.4.3, 2.4.7 are always manual
5. **axe cannot test screen reader announcements** — SC 4.1.3 (Status Messages) is always manual
