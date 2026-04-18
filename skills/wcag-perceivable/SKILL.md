---
name: wcag-perceivable
applyTo: "**/*.html, **/*.tsx, **/*.jsx, **/*.vue, **/*.css, **/*.scss, **/*video*, **/*media*, **/*audio*"
description: "WCAG 2.2 Perceivable — how to make images, colors, contrast, media, and visual content accessible. USE THIS SKILL whenever you work with: img/svg/icon alt text, CSS colors or contrast ratios, video/audio elements, text spacing, tooltips or hover content, form field styling, responsive reflow, or any visual presentation concern. If the file contains <img>, <svg>, <video>, <audio>, color-contrast values, or CSS that affects readability — this skill applies."
globs:
  - "**/*.html"
  - "**/*.tsx"
  - "**/*.jsx"
  - "**/*.vue"
  - "**/*.css"
  - "**/*.scss"
  - "**/*video*"
  - "**/*media*"
  - "**/*audio*"
tags:
  - accessibility
  - wcag22
  - perceivable
---

# WCAG 2.2 — Principle 1: Perceivable

**Definition:** Information and user interface components must be presentable to users in ways they can perceive.
Source: https://www.w3.org/TR/WCAG22/#perceivable
**Guidelines in this principle:** 4
**Success Criteria:** 9 Level A, 11 Level AA, 9 Level AAA (29 total)

---

## When This Skill Activates

This skill applies when the agent is working on files matching:
- `**/*.html, **/*.tsx, **/*.jsx, **/*.vue` — markup files where images, forms, and semantic structure are defined
- `**/*.css, **/*.scss` — style files affecting contrast, text spacing, reflow, visual presentation
- `**/*video*, **/*media*, **/*audio*` — media-related components requiring captions, descriptions, or alternatives

## Guidelines Index

| # | Guideline | File | SC Count | Key SC (A+AA) | Load When |
|---|---|---|---|---|---|
| 1.1 | Text Alternatives | `GL-1.1-text-alternatives.md` | 1 | 1.1.1 | `<img>`, `<svg>`, `<input type="image">`, icon components |
| 1.2 | Time-Based Media | `GL-1.2-time-based-media.md` | 9 | 1.2.1–1.2.5 | `<video>`, `<audio>`, media players, streaming |
| 1.3 | Adaptable | `GL-1.3-adaptable.md` | 6 | 1.3.1, 1.3.4, 1.3.5 | Forms, ARIA roles, semantic structure, autocomplete |
| 1.4 | Distinguishable | `GL-1.4-distinguishable.md` | 13 | 1.4.1, 1.4.3, 1.4.4, 1.4.5, 1.4.10, 1.4.11, 1.4.12, 1.4.13 | CSS colors, contrast, tooltips, hover/focus content |

## Cross-Guideline Rules for Principle 1

These rules apply whenever ANY guideline in this principle is active:

1. **Every non-text content needs a text alternative** (SC 1.1.1). Screen readers can't describe images, icons, or SVGs on their own — roughly 8 million people in the US alone use screen readers. Provide `alt`, `aria-label`, or a text track for any visual content. Ref: https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html
2. **Color alone is never sufficient** (SC 1.4.1). About 8% of men and 0.5% of women have color vision deficiency. If you mark an error with a red border only, they may not see it. Pair color with text, icons, or patterns. Ref: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
3. **Contrast minimum is 4.5:1 for normal text, 3:1 for large text** (SC 1.4.3). Low contrast makes text unreadable in bright environments or for users with low vision — this is the #1 most-detected issue by axe-core. Non-text UI components need 3:1 against adjacent colors (SC 1.4.11). Ref: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
4. **Don't break text spacing overrides** (SC 1.4.12). Users with dyslexia and low vision adjust line-height, letter spacing, and word spacing via browser extensions. Fixed-height containers or `overflow: hidden` can hide text when these overrides are active. Ref: https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html
5. **Content on hover/focus must be dismissible, hoverable, and persistent** (SC 1.4.13). Tooltips that vanish when moving the mouse frustrate magnifier users who need to reposition their viewport to read them. Ref: https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html

## Commonly Co-Activated Guidelines

When working on **form components with styling**, load these together:
- `GL-1.3-adaptable` + `GL-1.4-distinguishable` because form inputs need both semantic structure (SC 1.3.1, 1.3.5) and visible contrast (SC 1.4.3, 1.4.11)

When working on **media players**, load:
- `GL-1.1-text-alternatives` + `GL-1.2-time-based-media` because video elements need both alt text for poster images (SC 1.1.1) and captions/audio descriptions (SC 1.2.1–1.2.5)

When working on **tooltips or hover content**, load:
- `GL-1.4-distinguishable` (SC 1.4.13) + check `GL-2.1-keyboard` (SC 2.1.1) because hover content must also be keyboard-triggerable

## Priority Order

When context window is limited, load guidelines in this order:
1. **GL-1.4 Distinguishable** — highest SC count (13), includes contrast which is the #1 axe-core finding
2. **GL-1.3 Adaptable** — semantic structure failures are the #2 most common automated finding
3. **GL-1.1 Text Alternatives** — image alt text is universally needed
4. **GL-1.2 Time-Based Media** — load only when working with audio/video components

## Quick Example: #1 Mistake in This Principle

Missing or meaningless alt text on images:

```jsx
{/* ❌ Meaningless alt */}
<img src="hero.jpg" alt="image" />
<img src="logo.png" />  {/* missing alt entirely */}

{/* ✅ Descriptive for informative images */}
<img src="hero.jpg" alt="Team collaborating at a whiteboard" />

{/* ✅ Empty for decorative images */}
<img src="divider.png" alt="" />
```

For the full pattern catalog, load `GL-1.1-text-alternatives.md`.
