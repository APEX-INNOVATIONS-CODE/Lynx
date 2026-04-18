# Legal Compliance Reference

Mapping WCAG 2.2 criteria to legal frameworks. Use this reference when auditing
for specific regulatory compliance or when writing conformance reports.

**This is NOT legal advice.** Consult qualified legal counsel for jurisdiction-specific
compliance requirements.

---

## Framework Overview

| Framework | Region | Standard | Level Required | Deadline |
|---|---|---|---|---|
| **ADA** (Americans with Disabilities Act) | USA | WCAG 2.1 AA (DOJ rulemaking) | AA | Varies (2024-2026 for state/local gov) |
| **Section 508** (Rehabilitation Act) | USA (federal) | WCAG 2.0 AA (revised 2017, EN 301 549 aligned) | AA | Active |
| **EAA** (European Accessibility Act) | EU | EN 301 549 v3.2.1 → WCAG 2.1 AA + extras | AA + mobile/docs | **28 June 2025** |
| **EN 301 549** | EU | WCAG 2.1 AA (Chapter 9-11) + non-web ICT | AA | Active |
| **AODA** (Accessibility for Ontarians Act) | Ontario, Canada | WCAG 2.0 AA | AA | Active |
| **DDA** (Disability Discrimination Act) | UK | WCAG 2.1 AA (PSBAR regulations) | AA | Active |
| **BITV 2.0** | Germany | EN 301 549 / WCAG 2.1 AA | AA | Active |

---

## WCAG SC → Legal Framework Mapping

### Critical SC for ALL frameworks (Level A)

These 31 Level A criteria are required by every legal framework listed above.
Failure on any of these is a compliance violation everywhere.

| SC | Name | Common Violation | Legal Risk |
|---|---|---|---|
| 1.1.1 | Non-text Content | Missing alt text | High — easy to detect, often in complaints |
| 1.3.1 | Info and Relationships | Missing semantic structure | High — affects all AT users |
| 2.1.1 | Keyboard | Non-keyboard-operable elements | **Critical** — blocks access entirely |
| 2.4.1 | Bypass Blocks | No skip link | Medium |
| 2.4.2 | Page Titled | Missing or generic `<title>` | Medium |
| 3.1.1 | Language of Page | Missing `lang` attribute | Medium — easy fix, often flagged |
| 3.3.1 | Error Identification | Errors not described in text | High — affects form completion |
| 3.3.2 | Labels or Instructions | Missing form labels | High |
| 4.1.2 | Name, Role, Value | Custom widgets without ARIA | **Critical** — blocks AT interaction |

### Additional SC for Level AA (required by all frameworks)

| SC | Name | EAA/EN 301 549 Notes | ADA/508 Notes |
|---|---|---|---|
| 1.3.5 | Identify Input Purpose | Required by EN 301 549 | Required per DOJ rulemaking |
| 1.4.3 | Contrast (Minimum) | Required — 4.5:1 / 3:1 | Required — #1 automated finding |
| 1.4.11 | Non-text Contrast | Required — UI components 3:1 | Required |
| 2.4.7 | Focus Visible | Required | Required |
| 3.3.8★ | Accessible Authentication | Required by EAA | Not yet in 508 (WCAG 2.1 base) |

### WCAG 2.2 New SC (★) — Legal Status

| SC | Name | Level | EAA Status | ADA Status | Section 508 Status |
|---|---|---|---|---|---|
| 2.4.11 | Focus Not Obscured (Min) | AA | ⚠️ Likely via EN 301 549 update | Not yet required | Not yet required |
| 2.4.12 | Focus Not Obscured (Enh) | AAA | Not required | Not required | Not required |
| 2.4.13 | Focus Appearance | AAA | Not required | Not required | Not required |
| 2.5.7 | Dragging Movements | AA | ⚠️ Likely via EN 301 549 update | Not yet required | Not yet required |
| 2.5.8 | Target Size (Minimum) | AA | ⚠️ Likely via EN 301 549 update | Not yet required | Not yet required |
| 3.2.6 | Consistent Help | A | ⚠️ Likely via EN 301 549 update | Not yet required | Not yet required |
| 3.3.7 | Redundant Entry | A | ⚠️ Likely via EN 301 549 update | Not yet required | Not yet required |
| 3.3.8 | Accessible Auth (Min) | AA | ⚠️ Likely via EN 301 549 update | Not yet required | Not yet required |
| 3.3.9 | Accessible Auth (Enh) | AAA | Not required | Not required | Not required |

> **Note:** The EAA references EN 301 549, which is expected to incorporate WCAG 2.2
> in a future update. Until then, WCAG 2.2 new SC are best practice for EAA compliance
> but may not be strictly required. Apply them proactively.

---

## EN 301 549 — Beyond WCAG

EN 301 549 includes requirements beyond WCAG that web applications must meet:

| Clause | Requirement | Beyond WCAG? |
|---|---|---|
| 9.x | Web content → WCAG 2.1 AA | Maps directly |
| 10.x | Non-web documents (PDF, DOCX) | Yes — document accessibility |
| 11.x | Software UI (native apps, SPAs) | Yes — platform API exposure |
| 5.2 | Activation of accessibility features | Yes — don't disable AT |
| 5.3 | Biometrics | Yes — alternative to biometric ID |
| 6.x | ICT with two-way voice (VoIP) | Yes — real-time text |
| 7.x | ICT with video (conferencing) | Yes — caption support |
| 12.x | Documentation and support | Yes — accessible help docs |
| 13.x | ICT providing relay or emergency services | Yes — specific requirements |

---

## Conformance Report Templates

### VPAT (Voluntary Product Accessibility Template)

**Used for:** Section 508, ADA, procurement in USA
**Format:** ITI VPAT 2.5 — available at https://www.itic.org/policy/accessibility/vpat

Structure:
```
Product Name: [name]
WCAG 2.x Report:
  For each SC:
    Conformance Level: Supports | Partially Supports | Does Not Support | Not Applicable
    Remarks: [explanation]
```

### EU Declaration of Accessibility

**Used for:** EAA, EN 301 549
**Required content:**
1. Accessibility statement (published on website)
2. Disproportionate burden assessment (if applicable)
3. Feedback mechanism for users to report barriers
4. Link to enforcement procedure

---

## Risk Assessment for Common Violations

| Violation | Legal Risk | Litigation Frequency | Fix Difficulty |
|---|---|---|---|
| Missing alt text | High | Very Common | Low (auto) |
| No keyboard access | **Critical** | Common | Medium |
| Missing form labels | High | Common | Low (auto) |
| Low contrast | Medium | Common | Low-Medium |
| No skip link | Low-Medium | Occasional | Low (auto) |
| Missing page lang | Low | Rare in litigation | Low (auto) |
| No captions on video | High | Common | High (manual) |
| ARIA misuse | Medium | Occasional | Medium |
| Inaccessible CAPTCHA | High | Growing | Medium |
| No focus visible | Medium | Occasional | Low (auto) |

---

## Agent Guidance

When performing an audit with legal compliance framing:

1. **Ask which jurisdiction(s) apply** during Phase 0 (Discovery)
2. **Map findings to the relevant legal framework** in the report
3. **Prioritize Critical/High legal risk violations** — these are most likely
   to appear in complaints or lawsuits
4. **Note WCAG 2.2 new SC as proactive improvements** — even if not yet legally
   mandated, they will be, and they improve real usability
5. **Include conformance level per SC** in VPAT-style format if requested
6. **Never claim full conformance** from automated testing alone — reference
   `references/axe-core-mapping.md` for the 80% manual-only SC
