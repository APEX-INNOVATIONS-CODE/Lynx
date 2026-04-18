---
name: gl-2-3-seizures
applyTo: "**/*animation*, **/*.css, **/*.scss, **/*.tsx"
description: "WCAG 2.2 Guideline 2.3 — Seizures and Physical Reactions. USE THIS SKILL whenever you add: CSS animations, transitions, keyframe animations, flashing/blinking content, video with rapid scene changes, GIFs, or any content that flashes more than 3 times per second. Covers prefers-reduced-motion media query. If the page blinks, flashes, or has rapid movement — this skill applies. Photosensitive seizures affect ~1 in 4000 people."
globs:
  - "**/*animation*"
  - "**/*.css"
  - "**/*.scss"
  - "**/*.tsx"
tags:
  - accessibility
  - wcag22
  - gl-2-3
---

# Guideline 2.3 — Seizures and Physical Reactions

**Principle:** 2 — Operable
**Source:** https://www.w3.org/TR/WCAG22/#seizures-and-physical-reactions
**SC in this guideline:** 3 (1 A, 0 AA, 2 AAA)
**axe-core coverage:** 0 automated, 0 partial, 3 manual-only

---

## Quick Reference — Level A + AA Criteria

| SC | Name | Level | Test Type | axe-core |
|---|---|---|---|---|
| 2.3.1 | Three Flashes or Below Threshold | A | Manual | — |

---

## SC 2.3.1 — Three Flashes or Below Threshold

**Level:** A
**Applies to:** all animations, transitions, video content, flashing images, blinking text
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html

### Requirement

Content must not flash more than 3 times per second, OR the flash must be below general flash and red flash thresholds. This is a safety requirement — flashing content can cause seizures.

### Do This ✅

1. Avoid flashing content entirely when possible
2. If animations flash, keep below 3 flashes per second
3. Always respect `prefers-reduced-motion`
4. For video content, analyze for flash frequency before publishing

```css
/* ✅ Respect reduced motion */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* ✅ Gentle transition — no flashing */
.notification {
  transition: opacity 300ms ease-in-out;
}
```

### Don't Do This ❌ (Anti-Patterns)

```css
/* ❌ Rapid blinking — can cause seizures */
@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
.alert { animation: blink 0.2s infinite; } /* 5 flashes/sec — DANGEROUS */

/* ❌ Rapid color alternation */
@keyframes flash {
  0% { background: red; }
  50% { background: white; }
}
.warning { animation: flash 0.15s infinite; }
```

### axe-core Automation

- **No axe-core coverage.** Flash detection requires video analysis tools (e.g., PEAT — Photosensitive Epilepsy Analysis Tool).

### Manual Test Steps

1. Review all animations, transitions, and video content for flashing
2. Count flash frequency — must be ≤3 per second
3. Check for large-area flashes (>25% of viewport)
4. **Pass criterion:** No content flashes >3 times/second, or reduced motion disables it
5. **Fail criterion:** Any content exceeds 3 flashes/second in a 25%+ viewport area

### Dependencies

- Cross-ref: SC 2.2.2 (auto-playing animations must be pausable)

---

## Level AAA Criteria (Optional)

> **AAA Notice:** The following criteria are Level AAA and are NOT required for
> legal conformance. Apply only when explicitly requested.

### SC 2.3.2 — Three Flashes (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/three-flashes.html
Content does not contain anything that flashes more than 3 times per second. No threshold exception — absolute prohibition of >3 flashes/sec.

### SC 2.3.3 — Animation from Interactions (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
Motion animation triggered by interaction can be disabled, unless the animation is essential. Use `prefers-reduced-motion: reduce` to honor this preference.

```css
/* Recommended even at AA level */
@media (prefers-reduced-motion: reduce) {
  .parallax { transform: none; }
  .scroll-animation { animation: none; }
}
```
