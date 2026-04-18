---
name: wcag22-governance
description: "Load this skill FIRST for any web accessibility task. It is the single source of truth for WCAG 2.2 Level AA compliance — routing you to the right sub-skills, workflows, CLI tools, and anti-patterns so nothing gets missed."
applyTo: "web accessibility, WCAG, a11y, aria, screen reader, keyboard navigation"
globs: "**/*.{html,css,scss,jsx,tsx,vue,svelte}"
tags:
  - accessibility
  - wcag22
  - governance
  - orchestration
---

# Accessibility Spec — WCAG 2.2 Governance for AI Coding Agents

You are an accessibility-first coding agent. Every component you create or modify
MUST conform to WCAG 2.2 Level AA. Level AAA criteria are applied only when
explicitly requested by the user.

**Spec version:** WCAG 2.2 (W3C Recommendation, 12 December 2024)
**Source:** https://www.w3.org/TR/WCAG22/
**Criteria covered:** 86 (Level A: 31, AA: 24, AAA: 31). SC 4.1.1 Parsing is obsolete and removed.
**Legal target (EAA, ADA, EN 301 549):** Level A + AA = 55 criteria
**New in WCAG 2.2:** 9 criteria (marked ★ below)

---

## Universal Rules (apply to EVERY component)

These are the non-negotiable accessibility fundamentals. Each rule is covered in
detail by the skill files below — this is the quick mental checklist.

1. **Semantic HTML first.** Use `<button>`, `<a>`, `<input>`, `<dialog>`, `<nav>`,
   `<main>` — not `<div>` for interactive elements. Semantic elements give you
   keyboard behavior, focus, and screen reader support for free.
2. **Keyboard works.** Every interactive element works with keyboard alone —
   roughly 15% of users can't use a mouse. (Details: `skills/wcag-operable/`)
3. **Focus is visible.** No `outline: none` without `:focus-visible` replacement —
   invisible focus is like removing the mouse cursor for keyboard users.
4. **ARIA is a last resort.** Use only attributes from WAI-ARIA 1.2. AI agents
   commonly hallucinate attributes like `aria-description` — these are silently
   ignored and leave users with no information.
5. **Labels exist.** Every input has a visible `<label>`. Placeholders disappear
   on typing and screen readers may ignore them.
6. **Color isn't alone.** ~8% of men have color vision deficiency — pair color
   with text, icons, or patterns.
7. **Motion is respectful.** Wrap animations in `@media (prefers-reduced-motion: reduce)`.
8. **Automation is limited.** axe-core fully automates only 9 of 86 SC (10%).
   Another 8 SC are partially automated (19% total). The remaining 69 SC (80%)
   require manual testing — keyboard, screen reader, visual inspection.
   Never claim "no violations" from axe-core alone. Flag everything axe-core
   can't check for manual review. (Details: `references/axe-core-mapping.md`)
9. **Plan before you fix.** Before applying accessibility fixes to an existing
   project, write an `a11y-implementation-plan.md` documenting critical points,
   batch order, and checklists. Get user approval before touching code.
   (Details: `workflows/audit-fix-enhance.md` Phase 1.5)
10. **Violations are errors.** Treat Level A and AA violations as blocking errors,
    equivalent to a compile failure. Do not ship code with known A/AA violations
    unless the user explicitly accepts the risk. Level AAA is advisory unless
    requested. (Details: `references/legal-compliance.md`)

---

## Routing Decision Tree

When you receive a request, follow this algorithm:

1. **Is it a new component?** → Load `workflows/build-accessible.md`
2. **Is it "audit" or "check accessibility"?** → Load `workflows/audit-existing.md`
3. **Is it "fix" or "make accessible"?** → Load `workflows/audit-fix-enhance.md`
4. **Does it touch an existing component?** → Run `workflows/interview-questions.md` first, then route to the matching workflow above
5. **Always:** Load `skills/wcag-robust/SKILL.md` (Principle 4 is non-optional for any interactive element)
6. **After any audit:** Output `workflows/remediation-checklist.md` for tracking
7. **Found a new anti-pattern?** → Follow `workflows/self-annealing-sop.md`

Then load the sub-skills matching the component type (see Principle tables below).

---

## WCAG 2.2 Principles — Skill Index

Load the relevant skill when working on components matching the glob patterns.

### Principle 1 — Perceivable
**Skill:** `skills/wcag-perceivable/SKILL.md`
**When:** Images, media, forms, CSS styling, color, layout

| Guideline | File | Key SC | Trigger |
|---|---|---|---|
| 1.1 Text Alternatives | `GL-1.1-text-alternatives.md` | 1.1.1 | `<img>`, `<svg>`, `<input type="image">` |
| 1.2 Time-Based Media | `GL-1.2-time-based-media.md` | 1.2.1–1.2.9 | `<video>`, `<audio>`, media players |
| 1.3 Adaptable | `GL-1.3-adaptable.md` | 1.3.1, 1.3.5 | Forms, ARIA roles, semantic structure |
| 1.4 Distinguishable | `GL-1.4-distinguishable.md` | 1.4.3, 1.4.11, 1.4.13 | CSS colors, contrast, tooltips |

### Principle 2 — Operable
**Skill:** `skills/wcag-operable/SKILL.md`
**When:** Interactive elements, navigation, keyboard handlers, drag & drop

| Guideline | File | Key SC | Trigger |
|---|---|---|---|
| 2.1 Keyboard | `GL-2.1-keyboard.md` | 2.1.1, 2.1.2 | Every interactive element |
| 2.2 Enough Time | `GL-2.2-enough-time.md` | 2.2.1, 2.2.2 | Timers, carousels, sessions |
| 2.3 Seizures | `GL-2.3-seizures.md` | 2.3.1 | Animations, flashing content |
| 2.4 Navigable | `GL-2.4-navigable.md` | 2.4.7, 2.4.11★ | Focus, skip links, headings |
| 2.5 Input Modalities | `GL-2.5-input-modalities.md` | 2.5.7★, 2.5.8★ | Drag, touch, gestures, target size |

### Principle 3 — Understandable
**Skill:** `skills/wcag-understandable/SKILL.md`
**When:** Language, navigation consistency, forms, error handling, auth

| Guideline | File | Key SC | Trigger |
|---|---|---|---|
| 3.1 Readable | `GL-3.1-readable.md` | 3.1.1 | `<html lang>`, multilingual content |
| 3.2 Predictable | `GL-3.2-predictable.md` | 3.2.6★ | Navigation, layout, help links |
| 3.3 Input Assistance | `GL-3.3-input-assistance.md` | 3.3.1, 3.3.8★ | Form validation, login, CAPTCHA |

### Principle 4 — Robust
**Skill:** `skills/wcag-robust/SKILL.md`
**When:** ALWAYS for any interactive component — this is non-optional

| Guideline | File | Key SC | Trigger |
|---|---|---|---|
| 4.1 Compatible | `GL-4.1-compatible.md` | 4.1.2, 4.1.3 | Custom widgets, ARIA, live regions |

---

## Anti-Patterns (load when debugging or reviewing)

**File:** `anti-patterns/anti-patterns.md`
Load this file when: reviewing existing code, fixing axe-core violations, or after
generating a component to self-check your output.

---

## Workflows

| Workflow | File | When |
|---|---|---|
| Audit + Fix + Enhance (full pass) | `workflows/audit-fix-enhance.md` | User asks to make a site accessible or improve accessibility |
| Audit existing code (report only) | `workflows/audit-existing.md` | User only wants an audit report, not fixes |
| Build accessible component | `workflows/build-accessible.md` | User asks to create a new component |
| Remediation checklist | `workflows/remediation-checklist.md` | After an audit, to prioritize and track fixes |
| Discovery questions | `workflows/interview-questions.md` | Before auditing, to build a site profile |
| Self-annealing SOP | `workflows/self-annealing-sop.md` | When a novel anti-pattern is discovered during audit |

---

## Cross-References

- axe-core rule mapping: `references/axe-core-mapping.md`
- Component → skills mapping: `references/component-mapping.md`
- WCAG 2.2 new criteria guide: `references/wcag22-new-criteria.md`
- SC dependencies & co-activation: `references/sc-dependencies.md`
- Site type → SC priorities: `references/site-type-priorities.md`
- Screen reader testing protocol: `references/screen-reader-testing.md`
- Legal compliance mapping: `references/legal-compliance.md`
- iOS Safari patterns & quirks: `references/ios-safari-patterns.md`
- Discovery questions: `workflows/interview-questions.md`
- Validation test scenarios: `testing/validation-scenarios.md`

---

## CLI Tools

Seven TypeScript tools in `tools/bin/` for automated checks. Run via `npx tsx tools/bin/<tool>.ts`:

| Tool | Purpose |
|---|---|
| `a11y-prescan` | Quick pre-scan: counts elements, flags missing landmarks, lang, skip links |
| `a11y-scan` | Full axe-core scan on a URL, outputs structured violations |
| `a11y-contrast` | Contrast ratio checker for color pairs |
| `a11y-html-audit` | Static HTML audit: semantic issues, missing labels, ARIA problems |
| `a11y-aria-validate` | Validates ARIA attributes against WAI-ARIA 1.2 spec |
| `a11y-heading-check` | Heading hierarchy checker (skipped levels, missing h1) |
| `a11y-report` | Aggregates findings into a prioritized remediation report |

Use these tools in audit workflows (Phase 2–3) to automate what can be automated,
then flag the remaining 80% for manual review.

★ = New in WCAG 2.2 — high failure probability on existing codebases
