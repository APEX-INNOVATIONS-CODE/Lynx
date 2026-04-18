---
name: gl-3-1-readable
applyTo: "**/*.html, **/*.tsx, **/*.jsx"
description: "WCAG 2.2 Guideline 3.1 — Readable. USE THIS SKILL whenever you work with: the <html lang> attribute, multilingual content, language switching, abbreviations, or reading level. If you're setting up a page's language, adding content in multiple languages, or writing text that needs to be machine-readable for speech synthesis — this skill applies. Missing lang attribute is the #1 most common accessibility violation on the web."
globs:
  - "**/*.html"
  - "**/*.tsx"
  - "**/*.jsx"
tags:
  - accessibility
  - wcag22
  - gl-3-1
---

# Guideline 3.1 — Readable

**Principle:** 3 — Understandable
**Source:** https://www.w3.org/TR/WCAG22/#readable
**SC in this guideline:** 6 (1 A, 1 AA, 4 AAA)
**axe-core coverage:** 1 automated, 1 partial, 4 manual-only

---

## Quick Reference — Level A + AA Criteria

| SC | Name | Level | Test Type | axe-core |
|---|---|---|---|---|
| 3.1.1 | Language of Page | A | Automated | `html-has-lang, html-lang-valid` |
| 3.1.2 | Language of Parts | AA | Partial | `valid-lang` |

---

## SC 3.1.1 — Language of Page

**Level:** A
**Applies to:** every HTML page
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html

### Requirement

The default human language of each page must be programmatically determinable via the `lang` attribute on the `<html>` element using a valid BCP 47 language tag.

### Do This ✅

```html
<!-- ✅ English page -->
<html lang="en">

<!-- ✅ Italian page -->
<html lang="it">

<!-- ✅ Brazilian Portuguese -->
<html lang="pt-BR">
```

### Don't Do This ❌ (Anti-Patterns)

```html
<!-- ❌ Missing lang -->
<html>

<!-- ❌ Invalid lang value -->
<html lang="english">

<!-- ❌ Empty lang -->
<html lang="">
```

**Why AI makes this mistake:** Template boilerplates sometimes omit or hardcode the wrong `lang` attribute.

### axe-core Automation

- **Rule IDs:** `html-has-lang`, `html-lang-valid`
- **What it catches:** Missing `lang` attribute, invalid language codes
- **What it misses:** Correct tag but wrong language for the actual content

### Manual Test Steps

1. Inspect `<html>` element — verify `lang` attribute is present and matches content language
2. Enable screen reader — verify it uses the correct language voice
3. **Pass criterion:** `<html lang>` is present with valid BCP 47 tag matching content
4. **Fail criterion:** Missing, empty, or wrong language tag

---

## SC 3.1.2 — Language of Parts

**Level:** AA
**Applies to:** multilingual content, quotes in other languages, foreign terms
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html

### Requirement

When content includes passages in a different language from the page default, mark those passages with the appropriate `lang` attribute so screen readers switch pronunciation. Exception: proper names, technical terms, and words that have become part of the vernacular.

### Do This ✅

```html
<html lang="en">
<body>
  <p>The restaurant's motto is <span lang="fr">bon appétit</span>.</p>
  <blockquote lang="it">
    <p>La semplicità è la sofisticazione suprema.</p>
  </blockquote>
</body>
</html>
```

### Don't Do This ❌ (Anti-Patterns)

```html
<!-- ❌ Foreign-language passage without lang attribute -->
<p>The contract states: "Voraussetzung für die Nutzung ist die Zustimmung."</p>
<!-- Screen reader tries to pronounce German with English rules -->
```

### axe-core Automation

- **Rule ID:** `valid-lang`
- **What it catches:** Invalid `lang` attribute values on elements
- **What it misses:** Missing `lang` attribute on foreign language passages

### Manual Test Steps

1. Identify passages in languages different from the page language
2. Verify each has a `lang` attribute with the correct value
3. Test with screen reader — verify language switching occurs
4. **Pass criterion:** All non-default-language passages are marked with `lang`
5. **Fail criterion:** Screen reader mispronounces foreign passages due to missing `lang`

---

## Level AAA Criteria (Optional)

> **AAA Notice:** Apply only when explicitly requested.

### SC 3.1.3 — Unusual Words (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/unusual-words.html
Provide definitions for unusual words, idioms, and jargon. Use `<dfn>`, `<abbr>`, or link to a glossary.

### SC 3.1.4 — Abbreviations (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/abbreviations.html
Provide expanded form of abbreviations. Use `<abbr title="...">` element.

### SC 3.1.5 — Reading Level (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/reading-level.html
When text requires more than a lower secondary education reading level, provide a simplified version.

### SC 3.1.6 — Pronunciation (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/pronunciation.html
Provide pronunciation guide for words where meaning is ambiguous without knowing pronunciation.
