# Contributing to accessibility-spec

Thank you for considering a contribution! This project aims to help AI coding
agents produce WCAG 2.2 compliant code.

## How to Contribute

### Reporting Issues

- Use the [Bug Report](.github/ISSUE_TEMPLATE/bug_report.md) template for incorrect SC data, wrong axe-core mappings, or broken examples
- Use the [New Criterion](.github/ISSUE_TEMPLATE/new_criterion.md) template for missing coverage or improvement suggestions

### Proposing Changes

1. **Fork** the repository
2. **Create a branch** from `main` (e.g., `fix/sc-1.4.3-contrast-example`)
3. **Make your changes** following the guidelines below
4. **Submit a Pull Request** with a clear description

### Guidelines

#### For Guideline Files (GL-*.md)

Every SC section must have:
- **Requirement** — What the SC requires (cite W3C spec)
- **Do This** — Correct code example
- **Don't Do This** — Incorrect code example
- **axe-core** — Rule ID and what it catches (or "Not automated")
- **Manual Test** — Step-by-step human verification

#### For Anti-Patterns

- Include a real code example (❌ BAD + ✅ FIX)
- State which SC it violates
- Explain **why** AI agents make this mistake
- Follow the self-annealing SOP in `workflows/self-annealing-sop.md` when
  adding new patterns discovered during audits

#### Discovering New Anti-Patterns

When you find a recurring accessibility error not covered in the existing library:

1. Follow the process in `workflows/self-annealing-sop.md`
2. Validate the pattern against the W3C WCAG 2.2 spec
3. Add it to the appropriate `anti-patterns/*.md` file using the AP-N template
4. Cross-reference in the relevant GL file if applicable

#### For CLI Tools

- TypeScript strict mode, no `any` types
- Export functions for programmatic use, not just CLI
- Include exit codes: 0 = pass, 1 = findings, 2 = error

### Verification Standard

All normative claims must be verifiable against:
1. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
2. [WAI-ARIA 1.2](https://www.w3.org/TR/wai-aria-1.2/)
3. [axe-core rule docs](https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md)

Do not add SC data that hasn't been cross-checked with the W3C source.

## Code of Conduct

Be respectful and constructive. This project exists to make the web more
accessible to everyone — the same spirit applies to how we treat each other.

## License

By contributing, you agree that your contributions will be licensed under MIT.
