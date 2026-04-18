# Skills Index

Quick reference for all WCAG 2.2 skills in this repository. Each skill covers
one WCAG Principle and contains guideline files for each sub-topic.

---

## Principle 1 — Perceivable

**Skill:** [`wcag-perceivable/SKILL.md`](wcag-perceivable/SKILL.md)

| Guideline | File | SC Count | Key Topics |
|---|---|---|---|
| 1.1 Text Alternatives | [`GL-1.1-text-alternatives.md`](wcag-perceivable/GL-1.1-text-alternatives.md) | 1 | `<img>` alt, SVG, icon fonts |
| 1.2 Time-Based Media | [`GL-1.2-time-based-media.md`](wcag-perceivable/GL-1.2-time-based-media.md) | 9 | Captions, audio description, transcripts |
| 1.3 Adaptable | [`GL-1.3-adaptable.md`](wcag-perceivable/GL-1.3-adaptable.md) | 6 | Semantic structure, autocomplete, orientation |
| 1.4 Distinguishable | [`GL-1.4-distinguishable.md`](wcag-perceivable/GL-1.4-distinguishable.md) | 13 | Contrast, text spacing, reflow, hover |

---

## Principle 2 — Operable

**Skill:** [`wcag-operable/SKILL.md`](wcag-operable/SKILL.md)

| Guideline | File | SC Count | Key Topics |
|---|---|---|---|
| 2.1 Keyboard | [`GL-2.1-keyboard.md`](wcag-operable/GL-2.1-keyboard.md) | 4 | Tab, Enter, Space, no traps |
| 2.2 Enough Time | [`GL-2.2-enough-time.md`](wcag-operable/GL-2.2-enough-time.md) | 5 | Timers, auto-play, session timeout |
| 2.3 Seizures | [`GL-2.3-seizures.md`](wcag-operable/GL-2.3-seizures.md) | 3 | Flash limits, animation |
| 2.4 Navigable | [`GL-2.4-navigable.md`](wcag-operable/GL-2.4-navigable.md) | 13 | Focus visible, skip links, headings ★ |
| 2.5 Input Modalities | [`GL-2.5-input-modalities.md`](wcag-operable/GL-2.5-input-modalities.md) | 8 | Gestures, drag, target size ★ |

---

## Principle 3 — Understandable

**Skill:** [`wcag-understandable/SKILL.md`](wcag-understandable/SKILL.md)

| Guideline | File | SC Count | Key Topics |
|---|---|---|---|
| 3.1 Readable | [`GL-3.1-readable.md`](wcag-understandable/GL-3.1-readable.md) | 6 | `lang` attribute, reading level |
| 3.2 Predictable | [`GL-3.2-predictable.md`](wcag-understandable/GL-3.2-predictable.md) | 6 | Consistent navigation, help ★ |
| 3.3 Input Assistance | [`GL-3.3-input-assistance.md`](wcag-understandable/GL-3.3-input-assistance.md) | 9 | Errors, auth, redundant entry ★ |

---

## Principle 4 — Robust

**Skill:** [`wcag-robust/SKILL.md`](wcag-robust/SKILL.md)

| Guideline | File | SC Count | Key Topics |
|---|---|---|---|
| 4.1 Compatible | [`GL-4.1-compatible.md`](wcag-robust/GL-4.1-compatible.md) | 2 | ARIA, name/role/value, status messages |

---

## Cross-Cutting Resources

| Resource | Path |
|---|---|
| Anti-patterns (master) | [`../anti-patterns/anti-patterns.md`](../anti-patterns/anti-patterns.md) |
| ARIA misuse patterns | [`../anti-patterns/aria-misuse.md`](../anti-patterns/aria-misuse.md) |
| Keyboard failure patterns | [`../anti-patterns/keyboard-failures.md`](../anti-patterns/keyboard-failures.md) |
| Form error patterns | [`../anti-patterns/form-errors.md`](../anti-patterns/form-errors.md) |
| axe-core → SC mapping | [`../references/axe-core-mapping.md`](../references/axe-core-mapping.md) |
| SC dependency clusters | [`../references/sc-dependencies.md`](../references/sc-dependencies.md) |
| Component → skill mapping | [`../references/component-mapping.md`](../references/component-mapping.md) |
| WCAG 2.2 new criteria | [`../references/wcag22-new-criteria.md`](../references/wcag22-new-criteria.md) |
| Site type priorities | [`../references/site-type-priorities.md`](../references/site-type-priorities.md) |
| Screen reader testing | [`../references/screen-reader-testing.md`](../references/screen-reader-testing.md) |
| Legal compliance | [`../references/legal-compliance.md`](../references/legal-compliance.md) |
| iOS Safari patterns | [`../references/ios-safari-patterns.md`](../references/ios-safari-patterns.md) |

---

## Totals

| Level | SC Count | Status |
|---|---|---|
| A | 31 | Covered |
| AA | 24 | Covered |
| AAA | 31 | Covered (optional) |
| **Total** | **86** | SC 4.1.1 Parsing is obsolete and excluded |

★ = Contains criteria new in WCAG 2.2
