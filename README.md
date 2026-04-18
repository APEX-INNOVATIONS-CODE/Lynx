# Fabbrica Accessibility

**WCAG 2.2 governance system for AI coding agents.** 55 mandatory criteria, 7 CLI tools, zero infrastructure — drop it in, point your agent to `AGENTS.md`, ship compliant code. Built by [APEX](https://github.com/APEX-INNOVATIONS-CODE).

> axe-core catches 10% of WCAG failures. This spec covers the other 90% — the part your agent was silently ignoring.

---

## Why This Exists

AI agents generate accessible-looking code that fails real audits. They slap `aria-label` on everything, skip keyboard testing, hallucinate ARIA attributes, and call it done. Fabbrica Accessibility forces them to do it right:

- **55 Level A+AA criteria enforced as blocking errors** — violations equal compile failures, not warnings
- **Progressive skill loading** — agents read only what they need, no 50k-token context dumps
- **7 CLI tools** for automated contrast, ARIA validation, heading hierarchy, and axe-core scanning
- **27 codified anti-patterns** — ARIA misuse, keyboard traps, form errors caught before they ship
- **6 structured workflows** — from discovery interview to audit to fix to enhancement, nothing improvised
- **Mobile + iOS Safari coverage** — VoiceOver, TalkBack, touch targets, Dynamic Type, Safe Area
- **Legal mapping included** — ADA, Section 508, EAA, EN 301 549 with risk assessment matrix

---

## Coverage

| Metric | Value |
|---|---|
| WCAG version | 2.2 (W3C Rec, 12 December 2024) |
| Success Criteria | 86 active (4.1.1 Parsing removed) |
| Level A + AA (legal target) | 55 criteria |
| Level AAA (advisory) | 31 criteria |
| New in 2.2 | 9 criteria (★) |
| axe-core fully automated | ~9 SC (10%) |
| axe-core partial | ~8 SC (9%) |
| Manual testing required | ~69 SC (80%) |

---

## Quick Start

**Prerequisites:** Node.js ≥ 18, npm

```bash
# 1. Clone
git clone https://github.com/APEX-INNOVATIONS-CODE/lynx-accessibility.git
cd Fabbrica-accessibility

# 2. Install CLI tools
cd tools && npm install && npm run build && cd ..

# 3. Point your agent to the entry point
# AGENTS.md is auto-detected by GitHub Copilot, Claude Code, Cursor and opencode
```

That's it. Your agent now loads skills progressively from `AGENTS.md` — no configuration, no context overflow.

For submodule integration into an existing project:

```bash
git submodule add https://github.com/APEX-INNOVATIONS-CODE/lynx-accessibility.git .a11y
```

---

## Usage

### Contrast check

```bash
cd tools
node dist/bin/a11y-contrast.js "#333333" "#ffffff"
# → Ratio: 12.63:1 — AA ✓ AAA ✓ (normal text)
```

### Static HTML audit

```bash
node dist/bin/a11y-html-audit.js ../path/to/project --summary
# → 12 rules checked: missing labels, ARIA misuse, semantic issues
```

### Full axe-core scan (requires running site)

```bash
node dist/bin/a11y-scan.js http://localhost:3000
# → Playwright + axe-core: structured violations with SC mapping
```

### ARIA attribute validation

```bash
node dist/bin/a11y-aria-validate.js ../path/to/project
# → Validates against WAI-ARIA 1.2 spec — catches hallucinated attributes
```

---

## Architecture

```
AGENTS.md                          ← SSOT entry point — all agents start here
├── CLAUDE.md                      ← Auto-synced copy (Claude Code)
├── .cursorrules                   ← Auto-synced copy (Cursor)
├── COPILOT-INSTRUCTIONS.md        ← Auto-synced copy (GitHub Copilot)
│
├── skills/                        ← WCAG principles, loaded on demand
│   ├── wcag-perceivable/          ← Principle 1: images, media, forms, color (4 GL)
│   ├── wcag-operable/             ← Principle 2: keyboard, time, focus, touch (5 GL)
│   ├── wcag-understandable/       ← Principle 3: language, predictability, errors (3 GL)
│   └── wcag-robust/               ← Principle 4: ARIA, live regions (1 GL) — always loaded
│
├── anti-patterns/                 ← 27 codified failure patterns
│   ├── aria-misuse.md             ← 9 ARIA anti-patterns
│   ├── keyboard-failures.md       ← 9 keyboard trap patterns
│   └── form-errors.md             ← 9 form error patterns
│
├── workflows/                     ← Structured agent procedures
│   ├── audit-fix-enhance.md       ← Full pass: discover → audit → fix → enhance
│   ├── audit-existing.md          ← Report-only audit
│   ├── build-accessible.md        ← New component workflow
│   ├── interview-questions.md     ← Pre-audit discovery
│   ├── remediation-checklist.md   ← Post-audit fix tracking
│   └── self-annealing-sop.md      ← Novel anti-pattern capture
│
├── references/                    ← Deep-dive docs, loaded when needed
│   ├── axe-core-mapping.md        ← SC → axe-core rule mapping
│   ├── component-mapping.md       ← Component type → skill routing
│   ├── sc-dependencies.md         ← SC co-activation clusters
│   ├── ios-safari-patterns.md     ← iOS/Safari accessibility quirks
│   ├── screen-reader-testing.md   ← NVDA/VoiceOver/JAWS/TalkBack protocol
│   ├── legal-compliance.md        ← ADA/508/EAA/EN 301 549
│   └── ...
│
├── tools/                         ← 7 TypeScript CLI tools
│   ├── bin/                       ← Entry points
│   └── src/                       ← Implementations + tests
│
├── testing/                       ← HTML test components + validation scenarios
└── scripts/
    └── sync-agents.js             ← SSOT enforcement: AGENTS.md → all copies
```

### Orchestration flow

```
Request → AGENTS.md (routing decision tree)
            ↓
        Workflow selected (audit / build / fix)
            ↓
        Skills loaded per component type (Principles 1–4)
            ↓
        CLI tools run (automated 20%)
            ↓
        Manual checks flagged (remaining 80%)
            ↓
        Remediation checklist generated
```

---

## CLI Tools

| Tool | What it does |
|---|---|
| `a11y-prescan` | Scans codebase structure — frameworks, missing landmarks, lang, skip links |
| `a11y-scan` | Playwright + axe-core browser scan with structured violation output |
| `a11y-contrast` | WCAG contrast ratio calculator for any color pair |
| `a11y-html-audit` | Static HTML linter — 12 rules for semantics, labels, ARIA |
| `a11y-aria-validate` | Validates attributes against WAI-ARIA 1.2 — catches AI hallucinations |
| `a11y-heading-check` | Heading hierarchy analysis — skipped levels, missing h1 |
| `a11y-report` | Aggregates all findings into prioritized Markdown report |

All tools: `cd tools && node dist/bin/<tool>.js`

---

## Development

```bash
# Build CLI tools
cd tools && npm install && npm run build

# Run tests (18 unit tests, vitest)
npm test

# Watch mode
npm run test:watch

# SSOT sync (after editing AGENTS.md)
cd .. && node scripts/sync-agents.js

# Verify sync (CI mode — exits 1 if out of sync)
node scripts/sync-agents.js --check
```

### CI Pipeline

GitHub Actions on every push/PR to `main`:
- **Build + Test** — TypeScript compilation + vitest across Node 18/20/22
- **SSOT Check** — verifies all agent copies match `AGENTS.md`

---

## Documentation

| What | Where |
|---|---|
| Governance & universal rules | `AGENTS.md` |
| Skill files (WCAG principles) | `skills/` |
| Anti-pattern library | `anti-patterns/` |
| Workflow procedures | `workflows/` |
| Reference docs | `references/` |
| Test scenarios & KPIs | `testing/validation-scenarios.md` |
| Contribution guidelines | `.github/CONTRIBUTING.md` |
| Changelog | `CHANGELOG.md` |
| Italian README | `README.it.md` |

### Agent Compatibility

| Agent | Entry Point | Auto-detected |
|---|---|---|
| GitHub Copilot | `AGENTS.md` | Yes — via `applyTo` globs |
| Claude Code | `AGENTS.md` | Yes — via `globs` array |
| Cursor | `.cursorrules` | Yes — via `applyTo` string |
| OpenAI Codex | Manual reference | No — add to system prompt |

---

## Sources

All normative content derived from W3C primary sources:

1. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) — W3C Recommendation
2. [Understanding WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/) — W3C Working Group Note
3. [WAI-ARIA 1.2](https://www.w3.org/TR/wai-aria-1.2/) — W3C Recommendation
4. [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/) — W3C Group Note
5. [axe-core rule descriptions](https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md) — Deque Systems

---

## Support & Maintainers

- **Issues:** [GitHub Issues](https://github.com/APEX-INNOVATIONS-CODE/lynx-accessibility/issues) — use the provided templates
- **Maintainer:** [APEX](https://github.com/APEX-INNOVATIONS-CODE)
- **License:** [MIT](LICENSE)

---

*No normative claim without spec reference. No "accessible" label without evidence.*
