---
applyTo: ""
description: "Master workflow: full accessibility pass on an existing site — discovery, audit, fix, enhance, validate. Use when the user asks to make a site accessible or improve its accessibility."
tags:
  - accessibility
  - wcag22
  - workflow
  - audit
  - fix
  - enhance
---

# Workflow: Audit → Fix → Enhance

**Goal:** Take an existing web project from its current state to WCAG 2.2 AA conformance (or beyond), with fixes applied to the code and enhancements tailored to the site's purpose and audience.

**When to use this workflow:**
- User says "make this site accessible" or "check and fix accessibility"
- User asks for a full accessibility pass (not just an audit report)
- User wants to know what accessibility work their site needs *and* wants it done

**When NOT to use this workflow:**
- User only wants an audit report → use `audit-existing.md` directly
- User is building a new component from scratch → use `build-accessible.md`
- User asks about a single specific SC → load the relevant GL-*.md skill directly

**This workflow orchestrates — it does not duplicate.** It calls `audit-existing.md` for the audit phase and loads GL-*.md skills for fixes. The value of this file is the *flow* between phases and the *decision logic* for what to fix and enhance.

---

## Overview

```
Phase 0:   Discovery ──────── Build site profile (2-3 min with user)
    │
Phase 1:   Audit ──────────── Run audit-existing.md (automated + manual)
    │
Phase 1.5: Plan ───────────── Write a11y-implementation-plan.md → user approves
    │
Phase 2:   Fix ────────────── Apply fixes to code (auto / semi-auto / manual)
    │
Phase 3:   Enhance ────────── Propose context-specific improvements
    │
Phase 4:   Validate ───────── Before/after comparison + final report
```

---

## Phase 0: Discovery

**Time:** 2-3 minutes of conversation with the user.
**Input:** The user's codebase.
**Output:** A Site Profile that configures all subsequent phases.

### Step 0.1 — Pre-scan the codebase

Before asking questions, scan the project for signals. This reduces the number of questions you need to ask.

Look for:
- **Framework:** React (`jsx/tsx`), Vue (`.vue`), Svelte (`.svelte`), Angular, plain HTML
- **Auth:** login/signup routes, session handling, CAPTCHA
- **E-commerce:** cart, checkout, payment integration
- **Media:** `<video>`, `<audio>`, YouTube/Vimeo embeds
- **Forms:** `<form>`, `<input>`, multi-step flows
- **Drag:** `draggable`, DnD libraries (Sortable, react-dnd)
- **Sticky elements:** `position: fixed/sticky` in CSS
- **Language:** `<html lang>`, i18n files
- **Carousels:** Swiper, Slick, auto-playing content

Tell the user what you found: *"I can see this is a React project with a login page, forms, and no video content. Let me ask a few quick questions."*

### Step 0.2 — Ask core questions

Load `workflows/interview-questions.md` and ask the 4 core questions:
1. What type of site?
2. Who is the audience?
3. Any specific regulation?
4. What's the accessibility goal?

### Step 0.3 — Ask contextual questions (1-3 max)

Based on pre-scan results and core answers, ask relevant contextual questions from `interview-questions.md`.

### Step 0.4 — Build the Site Profile

Compile answers into the Site Profile format:

```markdown
## Site Profile
- **Type:** [site type]
- **Audience:** [audience]
- **Regulation:** [regulation]
- **Goal:** [AA baseline / AA + extras / partial AAA]
- **Framework:** [detected framework]
- **Key patterns:** [forms, auth, checkout, media, drag, carousel, etc.]
- **Notes:** [extra context]
```

**Checkpoint:** Site Profile is complete. Proceed to Phase 1.

---

## Phase 1: Audit

**Input:** Site Profile + codebase.
**Output:** Finding table with SC, severity, component, and fix category.

### Step 1.1 — Run the audit

Execute `workflows/audit-existing.md` Phases 1-6:
1. Automated scan (axe-core)
2. Keyboard navigation test
3. Screen reader test (see `references/screen-reader-testing.md` for detailed protocol)
4. Visual/CSS review
5. WCAG 2.2 new criteria check
6. Generate report

If the user specifies a legal jurisdiction (ADA, Section 508, EAA), load
`references/legal-compliance.md` and map findings to the relevant legal framework.

### Step 1.2 — Categorize findings for fix phase

For each finding in the audit report, add a **fix category**:

| Category | Description | Example |
|---|---|---|
| **Auto** | Deterministic fix, no user input needed | Add `lang="en"` to `<html>`, add `:focus-visible`, fix `autocomplete` values |
| **Semi-auto** | Agent proposes, user confirms the content | Alt text for images, label text for inputs, heading restructuring |
| **Manual** | Cannot be fixed with code alone — flag for user | Video captions, audio descriptions, content simplification |

Add the category column to the report:

```
| # | SC | Name | Level | Severity | Component | Description | Fix | Category |
```

**Sort by:** Severity (Critical → Major → Minor), then Level (A → AA), then Category (Auto first).

**Checkpoint:** Categorized finding table ready. Proceed to Phase 1.5.

---

## Phase 1.5: Implementation Plan

**Input:** Categorized finding table + Site Profile.
**Output:** A Markdown file (`a11y-implementation-plan.md`) saved to the project root.

**This phase is mandatory.** Do NOT skip it. Do NOT start fixing code before this document exists and the user has reviewed it. The plan is the contract between the agent and the user.

### Why this phase exists

Without a written plan, the AI agent may:
- Fix surface-level issues and miss deeper structural problems
- Apply fixes in the wrong order, breaking things already fixed
- Lose track of progress in large codebases and skip findings
- Apply fixes without the user understanding what's about to change

The implementation plan prevents all of these by forcing a pause between analysis and action.

### Step 1.5.1 — Write the plan document

Create `a11y-implementation-plan.md` in the project root with this structure:

```markdown
# Accessibility Implementation Plan

**Project:** [name]
**Date:** [date]
**Site Profile:** [type, audience, regulation, goal]
**Total findings:** [count]

---

## Critical Points

Document every structural issue that could affect the implementation strategy:

- [ ] [e.g., "The project uses Shadow DOM — standard label associations won't work"]
- [ ] [e.g., "CSS reset removes all focus outlines globally — must fix at base level first"]
- [ ] [e.g., "Heading hierarchy is broken site-wide, not just on one page"]
- [ ] [e.g., "Third-party carousel component is not keyboard-accessible — may need replacement"]

---

## Implementation Order

Fixes must be applied in this order to avoid regressions:

### Batch 1 — Foundation (breaks nothing, enables everything)
| # | SC | Fix | Category | Files affected | Risk |
|---|---|---|---|---|---|
| 1 | 3.1.1 | Add lang attribute | Auto | index.html | None |
| 2 | 2.4.7 | Add :focus-visible base styles | Auto | global.css | Low |
| ... | ... | ... | ... | ... | ... |

### Batch 2 — Structure
| # | SC | Fix | Category | Files affected | Risk |
|---|---|---|---|---|---|
| ... | ... | ... | ... | ... | ... |

### Batch 3 — Forms & Inputs
...

### Batch 4 — Interactive Components
...

### Batch N — Enhancements (Phase 3)
...

---

## Checklist — Pre-Implementation

- [ ] Site Profile confirmed by user
- [ ] All findings categorized (auto / semi-auto / manual)
- [ ] Critical points identified and documented above
- [ ] Batch order reviewed — no batch depends on a later batch
- [ ] User has reviewed this plan

## Checklist — Per Batch

Copy this for each batch and check off as you go:

- [ ] All fixes in this batch applied
- [ ] axe-core re-run after batch — new violations? regression?
- [ ] Keyboard spot-check on affected components
- [ ] Semi-auto items confirmed by user
- [ ] Batch marked complete in this document

## Checklist — Post-Implementation

- [ ] All auto fixes applied
- [ ] All semi-auto fixes confirmed and applied
- [ ] Manual residuals documented
- [ ] Enhancements proposed and decided
- [ ] Final axe-core scan shows improvement
- [ ] Final report generated

---

## Progress Tracker

| Batch | Status | Findings | Fixed | Remaining | Notes |
|---|---|---|---|---|---|
| 1 — Foundation | ⬜ Not started | X | 0 | X | |
| 2 — Structure | ⬜ Not started | X | 0 | X | |
| ... | ... | ... | ... | ... | |
| **Total** | | **X** | **0** | **X** | |

Update this table after completing each batch.
```

### Step 1.5.2 — Review with the user

Present the plan to the user. Highlight:
1. **Critical points** — things that might surprise them or require architectural decisions
2. **Batch order** — why this order makes sense (foundation first, then structure, then components)
3. **Risk column** — any fix that might change visible behavior or break a test

Ask: *"This is the implementation plan. Do you want to adjust the order, skip any batches, or add constraints before I start?"*

### Step 1.5.3 — Get user approval

Do NOT proceed to Phase 2 until the user confirms the plan. If they want changes, update the document first.

**Checkpoint:** Implementation plan written, reviewed, and approved. Proceed to Phase 2.

---

## Phase 2: Fix

**Input:** Categorized finding table + Site Profile (for framework style).
**Output:** Code changes applied + list of manual residuals.

### Principles

1. **Match the project's code style.** If the project uses React with TypeScript and CSS modules, write fixes in React with TypeScript and CSS modules. Do not inject vanilla HTML into a React project.
2. **Fix in batches.** Group related fixes (e.g., all contrast fixes together, all label fixes together) and validate after each batch.
3. **Auto fixes first.** Apply all auto-category fixes without interrupting the user. Then present semi-auto fixes for confirmation. Then list manual items.

### Step 2.0 — Update the plan as you go

As you complete each batch from the implementation plan:
1. Check off completed items in the per-batch checklist
2. Update the Progress Tracker table (status, fixed count, remaining count)
3. Note any unexpected issues or regressions in the Notes column
4. If a fix reveals a new critical point, add it to the Critical Points section and reassess batch order

The implementation plan is a **living document** — keep it current throughout Phase 2 and Phase 3.

### Step 2.1 — Apply auto fixes

These fixes are deterministic and safe to apply without user confirmation:

| Fix | SC | What to do |
|---|---|---|
| Add `lang` attribute | 3.1.1 | Add `lang="xx"` to `<html>` element matching the site's language |
| Add `:focus-visible` styles | 2.4.7 | If `outline: none` exists without replacement, add `:focus-visible` with ≥2px outline and ≥3:1 contrast |
| Add `scroll-padding-top` | 2.4.11 | If sticky header exists, add `scroll-padding-top` equal to header height to prevent focus obscuring |
| Fix `autocomplete` values | 1.3.5 | Add correct `autocomplete` attributes to name, email, phone, address, credit card fields |
| Add skip link | 2.4.1 | If no skip link exists and the page has navigation, add `<a href="#main-content" class="skip-link">Skip to content</a>` |
| Add `role="status"` or `role="alert"` | 4.1.3 | Toast/notification elements that are not announced need `role="status"` (polite) or `role="alert"` (urgent) |
| Fix empty buttons | 4.1.2 | Buttons with only an icon need `aria-label` describing the action |
| Fix empty links | 2.4.4 | Links with only an icon need `aria-label` or visible text |
| Mark decorative images | 1.1.1 | Images that are purely decorative get `alt=""` and `role="presentation"` if `<img>`, or `aria-hidden="true"` if `<svg>` |
| Add missing form associations | 1.3.1 | `<input>` without associated `<label>` → add `<label for="ID">` or wrap in `<label>` |

After applying, run axe-core to verify the auto fixes resolved findings.

### Step 2.2 — Propose semi-auto fixes

For each semi-auto finding, present the proposed fix and ask the user to confirm:

**Pattern:**
```
Finding: Image "hero-banner.jpg" has no alt text (SC 1.1.1)
Proposed fix: alt="[describe what the image shows — I can see it's a hero banner but I need you to describe the content]"
→ What should the alt text be?
```

```
Finding: Input field has no visible label (SC 3.3.2)
Proposed fix: <label for="search-input">Search</label>
→ Is "Search" the correct label for this field?
```

```
Finding: Heading hierarchy skips from h1 to h3 (SC 1.3.1)
Proposed fix: Change the h3 to h2, restructure subsections as h3
→ Does this heading structure match your content hierarchy?
```

Apply confirmed fixes. After each batch, validate with axe-core.

### Step 2.3 — List manual residuals

For findings that cannot be fixed with code changes, create a clear list:

```markdown
## Manual Actions Required

These items need human action — they cannot be resolved through code alone.

| # | SC | Issue | What you need to do |
|---|---|---|---|
| 1 | 1.2.2 | Videos lack captions | Add synchronized captions to all video content (SRT/VTT files) |
| 2 | 1.2.5 | Video shows visual content not described in audio | Create audio descriptions or detailed text transcripts |
| 3 | 3.3.8 | CAPTCHA requires cognitive function test | Replace with accessible alternative (invisible CAPTCHA, email verification, passkey) |
| 4 | 3.1.5 | Content readability is above lower secondary level | Rewrite key pages in simpler language (if AAA goal) |
```

**Checkpoint:** All auto and semi-auto fixes applied. Manual residual list provided. Proceed to Phase 3.

---

## Phase 3: Enhance

**Input:** Site Profile + fixed codebase.
**Output:** Context-specific enhancements proposed, confirmed, and applied.

This phase only runs if the Site Profile goal is "AA + extras" or "partial AAA" (not "AA baseline only").

### Step 3.1 — Build enhancement list

1. Load `references/site-type-priorities.md`
2. Look up the site type from the Site Profile → get the site-type SC table
3. Look up the audience (if specific) → get the audience-specific SC section
4. Merge both lists, remove duplicates, and remove any SC already addressed in Phase 2
5. Sort by: already at A/AA level first, then AAA recommendations

### Step 3.2 — Present enhancements to the user

For each enhancement, explain *why* it matters for their specific context:

**Pattern:**
```
Enhancement: SC 3.3.4 — Error Prevention (Legal, Financial)
Why it matters for your e-commerce site: Your checkout form collects payment data. 
If a user accidentally submits wrong card details, they should be able to review 
and correct before the payment is processed. This is especially important for users 
with motor or cognitive disabilities who may make accidental inputs.
→ Would you like me to implement a review step before payment submission?
```

Do not dump all enhancements at once. Present them in groups of 2-3, wait for the user to decide, then proceed.

### Step 3.3 — Apply confirmed enhancements

For each enhancement the user approves:
1. Load the relevant GL-*.md skill for the SC
2. Apply the code changes following the same framework style as the project
3. Validate with axe-core (for automated SC) or manual check

**Checkpoint:** Enhancements applied. Proceed to Phase 4.

---

## Phase 4: Validate

**Input:** Fixed + enhanced codebase.
**Output:** Final report with before/after metrics.

### Step 4.1 — Re-run axe-core

Run the same axe-core command from Phase 1:

```bash
npx @axe-core/cli {URL_OR_FILE} --tags wcag2a,wcag2aa,wcag22aa
```

Compare results:
- **Before:** X violations found in Phase 1
- **After:** Y violations remaining
- **Resolved:** X - Y violations fixed

### Step 4.2 — Keyboard spot-check

Tab through the areas where fixes were applied. Verify:
- [ ] Focus is visible on all modified elements
- [ ] No new keyboard traps introduced
- [ ] Skip link works (if added)
- [ ] Modals/dialogs trap focus correctly (if modified)

### Step 4.3 — Mobile spot-check

If the site targets mobile users, test fixes on real devices.
**Detailed protocol:** `references/screen-reader-testing.md` → "Mobile Testing Protocol"

1. Verify touch targets ≥24×24 CSS px on modified elements (SC 2.5.8★)
2. Test modified forms with VoiceOver (iOS) and TalkBack (Android)
3. Confirm orientation, zoom, and system font scaling still work after fixes
4. Verify gesture alternatives for any new/modified drag or swipe interactions

**Checkpoint:** Mobile fixes validated on at minimum one iOS and one Android device.

### Step 4.4 — Generate final report

```markdown
## Accessibility Report — [Project Name]

### Site Profile
[paste the Site Profile from Phase 0]

### Summary
- **Violations found:** [count from Phase 1]
- **Auto-fixed:** [count]
- **Semi-auto fixed (user confirmed):** [count]
- **Enhancements added:** [count]
- **Manual residuals:** [count — things the user still needs to do]
- **Violations remaining (axe-core):** [count from Phase 4]

### Fixes Applied
| # | SC | What was fixed | Category |
|---|---|---|---|
| 1 | 3.1.1 | Added lang="en" to <html> | Auto |
| 2 | 2.4.7 | Added :focus-visible styles | Auto |
| ... | ... | ... | ... |

### Enhancements Added
| # | SC | Enhancement | Why (from site profile) |
|---|---|---|---|
| 1 | 3.3.4 | Review step before payment | E-commerce: financial error prevention |
| ... | ... | ... | ... |

### Manual Actions Still Required
| # | SC | Issue | What to do |
|---|---|---|---|
| 1 | 1.2.2 | Videos lack captions | Add SRT/VTT caption files |
| ... | ... | ... | ... |

### Next Steps
- Address manual residuals listed above
- Re-run this workflow after adding new features
- Consider scheduling periodic accessibility audits (quarterly recommended)
```

**Checkpoint:** Final report delivered. Workflow complete.

---

## Decision Logic: Edge Cases

### The user says "just fix it, don't ask me questions"

Skip Phase 0 (use defaults: generic site, general audience, AA + extras). Run Phases 1-4 with auto fixes only — skip semi-auto (apply best-guess) and list everything uncertain as manual residuals. Note in the report: *"This audit was run without site context. Some fixes may not match your intent — review the changes."*

### The user only wants specific pages audited

Scope the audit to listed pages. Note in the report: *"This audit covers [pages]. Other pages may have additional issues."*

### axe-core is not available

Proceed with manual-only audit (Phases 2-6 of `audit-existing.md`). Note in the report: *"Automated scanning was not available. This audit relies on manual review and may miss some violations. Install axe-core for more complete coverage."*

### The project is server-rendered (no localhost URL)

If you can't run axe-core on a URL, scan the HTML source files directly. For dynamic content, note: *"This audit covers static HTML templates. Dynamic content rendered by JavaScript may have additional issues — test in a browser with axe-core extension."*

### The user wants AAA

Load `references/site-type-priorities.md` AAA sections. Apply all AAA criteria relevant to the site type as part of Phase 2/3 (instead of treating them as optional enhancements). Note: full AAA conformance across all 86 SC is rare and extremely difficult — set expectations clearly.

---

## Quick Reference: Which Skills to Load per SC

When fixing a specific SC violation, load the corresponding GL file:

| SC range | Guideline file |
|---|---|
| 1.1.x | `skills/wcag-perceivable/GL-1.1-text-alternatives.md` |
| 1.2.x | `skills/wcag-perceivable/GL-1.2-time-based-media.md` |
| 1.3.x | `skills/wcag-perceivable/GL-1.3-adaptable.md` |
| 1.4.x | `skills/wcag-perceivable/GL-1.4-distinguishable.md` |
| 2.1.x | `skills/wcag-operable/GL-2.1-keyboard.md` |
| 2.2.x | `skills/wcag-operable/GL-2.2-enough-time.md` |
| 2.3.x | `skills/wcag-operable/GL-2.3-seizures.md` |
| 2.4.x | `skills/wcag-operable/GL-2.4-navigable.md` |
| 2.5.x | `skills/wcag-operable/GL-2.5-input-modalities.md` |
| 3.1.x | `skills/wcag-understandable/GL-3.1-readable.md` |
| 3.2.x | `skills/wcag-understandable/GL-3.2-predictable.md` |
| 3.3.x | `skills/wcag-understandable/GL-3.3-input-assistance.md` |
| 4.1.x | `skills/wcag-robust/GL-4.1-compatible.md` |

Also load `anti-patterns/anti-patterns.md` when fixing violations — the fix might be an anti-pattern in disguise.
