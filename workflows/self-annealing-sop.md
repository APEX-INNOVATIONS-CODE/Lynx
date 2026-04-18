# Self-Annealing SOP — Anti-Pattern Discovery Workflow

**Purpose:** Structured process for capturing novel accessibility error patterns
and codifying them into the anti-patterns library. This closes the feedback loop
between real-world audits and the spec's anti-pattern knowledge.

---

## When to Trigger

This SOP activates when an AI agent or human reviewer encounters:

1. A **recurring violation** that isn't captured in `anti-patterns/*.md`
2. An **AI-specific mistake** (hallucinated ARIA, wrong role, etc.)
3. A **violation pattern** seen across 2+ projects
4. A **false-positive mitigation** — a pattern axe-core flags incorrectly

---

## Process

### Step 1 — Detect & Document

When a novel error pattern is identified during any workflow:

```markdown
## New Pattern Report
- **Pattern name:** [short descriptive name]
- **SC violated:** [e.g., 4.1.2]
- **Category:** ARIA misuse | Keyboard failure | Form error | [new category]
- **Observed in:** [project/component where it was found]
- **Frequency:** one-off | recurring | pervasive
- **Root cause:** [why the AI agent or developer made this mistake]
```

### Step 2 — Validate Against Spec

Before adding to the library, verify:

- [ ] The SC citation is correct (check against W3C WCAG 2.2)
- [ ] The pattern genuinely fails the cited SC (not just bad practice)
- [ ] The pattern isn't already covered in existing anti-patterns
- [ ] The BAD and FIX code examples compile/render correctly

### Step 3 — Classify

Determine which anti-pattern file the pattern belongs to:

| Category | File | Trigger |
|---|---|---|
| ARIA misuse | `anti-patterns/aria-misuse.md` | Wrong role, hallucinated attr, missing state |
| Keyboard failures | `anti-patterns/keyboard-failures.md` | Focus trap, missing handler, non-interactive trap |
| Form errors | `anti-patterns/form-errors.md` | Missing label, invisible error, placeholder-only |
| **New category** | `anti-patterns/[new-category].md` | Patterns that don't fit above — create new file |

### Step 4 — Write the Entry

Follow this template (matches existing anti-pattern format):

```markdown
### AP-[N]: [Pattern Name]

**SC:** [X.Y.Z] — [SC Name]
**Severity:** Critical | High | Medium
**AI frequency:** Very Common | Common | Occasional

The AI agent [does X] because [reason].

❌ BAD:
```html
<!-- incorrect code example -->
```

✅ FIX:
```html
<!-- corrected code example -->
```

**Why AI does this:** [1-2 sentences explaining the root cause]
**Detection:** [axe-core rule ID if detectable, or "Manual only"]
```

### Step 5 — Increment & Cross-Reference

1. Number the pattern sequentially within its file (AP-10, AP-11, etc.)
2. Update the count at the top of the file
3. If the pattern relates to a specific GL file, add a cross-reference in the
   relevant `skills/wcag-*/GL-*.md` under its Anti-Patterns section
4. Update `anti-patterns/anti-patterns.md` master index if adding a new category

### Step 6 — Update CONTRIBUTING.md

If a new anti-pattern category file was created:
- Add it to the "For Anti-Patterns" section of `.github/CONTRIBUTING.md`
- Add it to the `anti-patterns/anti-patterns.md` index

---

## Integration with Audit Workflow

In `workflows/audit-fix-enhance.md`:

- **Phase 2 (Fix):** When fixing violations, check if any pattern is novel → trigger Step 1
- **Phase 4 (Report):** Include a "Novel Patterns Discovered" section listing any
  patterns captured during the audit

---

## Automation Hooks

For CI integration, the self-annealing process can be partially validated:

```yaml
# In .github/workflows/ci.yml — validate anti-pattern file structure
- name: Validate anti-pattern format
  run: |
    for f in anti-patterns/aria-misuse.md anti-patterns/keyboard-failures.md anti-patterns/form-errors.md; do
      grep -c "^### AP-" "$f" || echo "WARNING: $f has no AP entries"
    done
```

---

## Metrics

Track the health of the self-annealing loop:

- **Discovery rate:** How many new patterns per month?
- **Coverage gap:** Which SC have zero anti-patterns?
- **Agent recurrence:** After codifying a pattern, does the agent repeat it?

A healthy system discovers 1-3 patterns per quarter and trends toward zero
recurrence on codified patterns.
