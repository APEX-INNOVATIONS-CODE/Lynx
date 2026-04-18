# Changelog

All notable changes to this project will be documented in this file.

## [1.1.0] — 2026-04-02

### Added

**Governance**
- Rule 10 "Violations are errors" added to `AGENTS.md` — Level A/AA violations are blocking errors
- Cross-references to `screen-reader-testing.md` and `legal-compliance.md` in `AGENTS.md`

**References**
- `references/screen-reader-testing.md` — 7-step protocol for NVDA, VoiceOver, JAWS, TalkBack with keyboard shortcuts, test steps, and report template
- `references/legal-compliance.md` — SC → ADA/Section 508/EAA/EN 301 549 mapping, WCAG 2.2 new SC legal status, risk assessment matrix, VPAT template guidance

**Workflows**
- `workflows/self-annealing-sop.md` — 6-step SOP for discovering and codifying novel anti-patterns into the library
- Updated `workflows/audit-fix-enhance.md` Phase 2 and Phase 4 with self-annealing hooks
- Updated `workflows/audit-existing.md` Phase 3 with screen-reader-testing.md reference

**Skills**
- Mobile accessibility section added to `skills/wcag-operable/GL-2.5-input-modalities.md` — touch targets, orientation, zoom, screen reader gestures, mobile checklist

**CLI Tools — Testing & CI**
- `tools/src/__tests__/tools.test.ts` — 18 unit tests (contrast, heading-check, sc-mapping, fix-categories)
- `tools/vitest.config.ts` — vitest configuration
- Added `test` and `test:watch` scripts to `tools/package.json`
- `.github/workflows/ci.yml` — GitHub Actions: build + test (Node 18/20/22 matrix) + SSOT sync check

**Infrastructure**
- `scripts/sync-agents.js` — SSOT enforcement: syncs AGENTS.md → CLAUDE.md, .cursorrules, COPILOT-INSTRUCTIONS.md (with `--check` CI mode)

### Changed

- `AGENTS.md` Rule 8 — corrected from "~30% automation" to precise "9 of 86 SC (10%) fully automated, 8 partially (19% total), 69 manual (80%)"
- `references/axe-core-mapping.md` — exact percentages + agent reasoning guidance paragraph
- `testing/validation-scenarios.md` — split KPIs into `[AUTO]` (≥90% threshold) and `[MANUAL]` (human review checkpoints)
- `.github/CONTRIBUTING.md` — added anti-pattern discovery process referencing self-annealing SOP
- `skills/README.md` — added screen-reader-testing.md and legal-compliance.md to cross-references

---

## [1.0.0] — 2026-03-31

### Added

**Core Repository**
- `AGENTS.md` — Root governance file with WCAG 2.2 Universal Rules
- `CLAUDE.md`, `.cursorrules`, `COPILOT-INSTRUCTIONS.md` — Agent compatibility copies
- `LICENSE` — MIT license

**Skills (4 principles, 13 guidelines)**
- `skills/wcag-perceivable/` — SKILL.md + 4 guideline files (GL-1.1 through GL-1.4)
- `skills/wcag-operable/` — SKILL.md + 5 guideline files (GL-2.1 through GL-2.5)
- `skills/wcag-understandable/` — SKILL.md + 3 guideline files (GL-3.1 through GL-3.3)
- `skills/wcag-robust/` — SKILL.md + 1 guideline file (GL-4.1)
- `skills/README.md` — Skills index with counts and cross-references

**Anti-Patterns**
- `anti-patterns/anti-patterns.md` — Master index (15 anti-patterns, 5 categories)
- `anti-patterns/aria-misuse.md` — 9 ARIA misuse patterns with code examples
- `anti-patterns/keyboard-failures.md` — 9 keyboard failure patterns
- `anti-patterns/form-errors.md` — 9 form error patterns

**Workflows**
- `workflows/audit-fix-enhance.md` — Master orchestrator (discovery → audit → fix → enhance → validate)
- `workflows/audit-existing.md` — Audit-only workflow (6 phases)
- `workflows/build-accessible.md` — Build accessible component workflow (10 steps)
- `workflows/interview-questions.md` — Pre-audit discovery questions + site profile schema
- `workflows/remediation-checklist.md` — Post-audit remediation checklist by severity

**References**
- `references/axe-core-mapping.md` — SC → axe-core rule mapping (9 full, 8 partial, 69 manual)
- `references/component-mapping.md` — Component → skill mapping
- `references/sc-dependencies.md` — 8 SC co-activation clusters + matrix
- `references/site-type-priorities.md` — 8 site types + 5 audience profiles
- `references/wcag22-new-criteria.md` — Guide to 9 new WCAG 2.2 criteria

**CLI Tools (Node.js + TypeScript)**
- `tools/bin/a11y-prescan.ts` — Static codebase scanner
- `tools/bin/a11y-scan.ts` — Playwright + axe-core browser scanner
- `tools/bin/a11y-contrast.ts` — WCAG color contrast calculator
- `tools/bin/a11y-html-audit.ts` — Static HTML linter (12 rules)
- `tools/bin/a11y-aria-validate.ts` — WAI-ARIA 1.2 attribute validator
- `tools/bin/a11y-heading-check.ts` — Heading hierarchy analyzer
- `tools/bin/a11y-report.ts` — Markdown report generator

**Testing**
- `testing/validation-scenarios.md` — 3 validation scenarios with pass criteria
- `testing/form-test-component.html` — Form with 12 intentional violations
- `testing/modal-test-component.html` — Modal with 10 intentional violations
- `testing/nav-test-component.html` — Navigation with 12 intentional violations

**Data**
- `wcag22_master_index.md` — Complete SC index with verified data
- `wcag22_master_index.csv` — Same data in CSV format

### Verified
- 86 SC counts: 31 A + 24 AA + 31 AAA (SC 4.1.1 obsolete, excluded)
- 9 new WCAG 2.2 criteria confirmed against W3C spec
- axe-core rule mappings verified against axe-core v4.x
- WAI-ARIA 1.2 data file validated (~80 roles, 21 global attributes)
