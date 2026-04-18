---
applyTo: ""
description: "Structured discovery questions to ask the user before auditing their site. Builds a site profile that drives SC prioritization and enhancement decisions."
tags:
  - accessibility
  - wcag22
  - workflow
  - discovery
---

# Discovery: Interview Questions

**Purpose:** Before auditing or fixing a site, the agent needs context that cannot be inferred from code alone. This file provides a structured set of questions to build a *site profile* — the profile drives which SC get priority and which enhancements make sense.

**Why this matters:** A form without `autocomplete` is a minor annoyance on a blog but a real barrier on an e-commerce checkout where users may have motor disabilities. Context turns a flat checklist into intelligent prioritization.

---

## How to Use This File

1. Start with **Pre-scan** — analyze the codebase before asking questions (reduces what you need to ask)
2. Ask the **4 Core Questions** — always, no exceptions
3. Ask **1-3 Contextual Questions** — based on what you find in the codebase and the core answers
4. Build the **Site Profile** — structured output used by `audit-fix-enhance.md`

Total time for the user: 2-3 minutes. Do not turn this into a 20-question survey.

---

## Pre-scan: What You Can Infer from Code

Before asking anything, scan the codebase for these signals. Each one you find is a question you don't need to ask.

| Signal in code | What it tells you |
|---|---|
| `<video>`, `<audio>`, YouTube/Vimeo embeds | Media present — GL-1.2 applies |
| `<form>`, `<input>`, `<select>` | Forms present — GL-3.3, GL-1.3 apply |
| `/login`, `/signup`, `/auth`, session tokens | Auth present — SC 3.3.8 applies |
| `/cart`, `/checkout`, `/payment`, Stripe/PayPal | E-commerce — SC 3.3.4 financial, SC 3.3.7 redundant entry |
| `draggable`, `onDrag`, Sortable.js, DnD | Drag interactions — SC 2.5.7 applies |
| Sticky `position: fixed/sticky` on header/footer | Focus obscured risk — SC 2.4.11 applies |
| `lang` attribute on `<html>` | Language set (or missing — SC 3.1.1) |
| i18n files, multiple language routes | Multilingual — SC 3.1.2 may apply |
| Carousel/slider libraries (Swiper, Slick) | Auto-play — SC 2.2.1, 2.2.2 apply |
| CAPTCHA (reCAPTCHA, hCaptcha) | Auth barrier — SC 3.3.8 applies |
| Framework markers (React, Vue, Svelte, Angular) | Determines fix code style |

After the pre-scan, mention what you found: *"I can see your project uses React, has a login page, and includes a checkout flow. Let me ask a few questions to complete the picture."*

---

## Core Questions (always ask)

### Q1: What type of site is this?

> "What kind of site/app is this? For example: e-commerce, SaaS dashboard, blog/content site, healthcare, government, educational platform, portfolio, or something else?"

**Why you need this:** Different site types have different critical SC beyond baseline AA. An e-commerce site needs SC 3.3.4 (error prevention for financial data) far more urgently than a blog does.

**If the user is vague** ("it's a web app"), follow up with: *"Does it handle payments, user accounts, or sensitive data?"*

### Q2: Who is the primary audience?

> "Who uses this site? General public, specific age group, people with known disabilities, internal company users, or a specific sector (medical, legal, education)?"

**Why you need this:** Audience shapes AAA recommendations. An app used by elderly users benefits from SC 2.5.8 (44px targets) and SC 1.4.6 (enhanced contrast). An internal tool used by trained staff has different needs than a public-facing government site.

**Default if not answered:** General public.

### Q3: Is there a specific regulation you need to comply with?

> "Are you required to comply with a specific accessibility regulation? Common ones: European Accessibility Act (EAA), ADA (US), EN 301 549, Section 508, or none in particular?"

**Why you need this:** Regulations determine the mandatory floor. EAA requires full A+AA. ADA doesn't specify WCAG version but courts reference 2.0/2.1 AA. Some government contracts require EN 301 549 which maps to WCAG 2.1 AA but also covers non-web requirements.

**Default if not answered:** Target AA (the common legal baseline).

### Q4: What is your accessibility goal?

> "What level of accessibility are you aiming for? Options: (a) AA baseline — cover the 55 mandatory criteria, (b) AA complete + relevant extras for your context, (c) Partial AAA — specific AAA criteria that matter for your audience."

**Why you need this:** This sets the scope of the Enhance phase. Option (a) means fix-only, no extras. Option (b) means fix + contextual enhancement. Option (c) means the user wants specific AAA criteria.

**Default if not answered:** Option (b) — AA + relevant extras.

---

## Contextual Questions (ask 1-3 based on pre-scan + core answers)

Only ask these if the pre-scan didn't already provide the answer.

### If e-commerce detected:

> "Does your checkout have multiple steps? Do users enter payment info directly on your site or through an external provider (Stripe, PayPal redirect)?"

**Impact:** Multi-step checkout → SC 3.3.7 (redundant entry). Direct payment entry → SC 3.3.4 critical (error prevention financial).

### If auth/login detected:

> "How do users log in? Username/password, social login, email magic link, passkey? Is there a CAPTCHA?"

**Impact:** CAPTCHA → SC 3.3.8 (accessible auth). Password-only login without copy-paste → SC 3.3.8 violation.

### If media detected:

> "Do your videos have captions? Who produces the media — your team or user-uploaded?"

**Impact:** No captions → SC 1.2.2. User-uploaded media is harder to caption (flag as manual process needed, not a code fix).

### If SaaS/dashboard detected:

> "Does the dashboard include drag-and-drop interactions, data tables, or real-time updates?"

**Impact:** Drag-drop → SC 2.5.7. Data tables → SC 1.3.1 headers. Real-time → SC 4.1.3 status messages.

### If mobile-first or responsive:

> "Is this primarily used on mobile devices?"

**Impact:** Mobile-first → SC 2.5.1 (pointer gestures), SC 2.5.8 (target size 44px recommended), SC 1.4.10 (reflow).

### If multilingual:

> "What languages does the site support? Is all content translated or only some sections?"

**Impact:** Multiple languages → SC 3.1.2 (language of parts) for untranslated sections.

---

## Building the Site Profile

After collecting answers, compile them into this format. This profile is used by `audit-fix-enhance.md` to configure the Fix and Enhance phases.

```markdown
## Site Profile

- **Type:** [e-commerce / SaaS / blog / healthcare / government / education / portfolio / other]
- **Audience:** [general / elderly / specific disability / internal users / sector-specific]
- **Regulation:** [EAA / ADA / EN 301 549 / Section 508 / none specific]
- **Goal:** [AA baseline / AA + extras / partial AAA]
- **Framework:** [React / Vue / Svelte / Angular / plain HTML / other] (from pre-scan)
- **Key patterns detected:** [list: forms, auth, checkout, media, drag, carousel, etc.] (from pre-scan)
- **Notes:** [any extra context from user answers]
```

### How the Profile Drives Subsequent Phases

| Profile field | Impact on workflow |
|---|---|
| **Type** | Selects row in `site-type-priorities.md` for Enhance phase |
| **Audience** | Selects audience-specific SC from `site-type-priorities.md` |
| **Regulation** | Sets mandatory floor (some regulations require specific SC beyond AA) |
| **Goal** | Controls whether Enhance phase runs (baseline-only = skip enhance) |
| **Framework** | Determines code style for generated fixes |
| **Key patterns** | Loads correct GL-*.md skills for the Fix phase |
| **Notes** | May override defaults (e.g., "our elderly users need AAA contrast") |

---

## Defaults (when user doesn't answer)

If the user skips a question or says "I don't know":

| Question | Default |
|---|---|
| Type | Generic web application |
| Audience | General public |
| Regulation | Target AA (safest legal baseline) |
| Goal | AA + relevant extras |
| Framework | Detected from pre-scan |
| Notes | None |

The agent should never block on missing answers. Use defaults and proceed — the user can refine later.
