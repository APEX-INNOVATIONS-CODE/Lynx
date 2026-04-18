---
applyTo: ""
description: "Maps site types and audience profiles to WCAG SC priorities beyond AA baseline. Used by the Enhance phase of audit-fix-enhance workflow."
tags:
  - accessibility
  - wcag22
  - reference
  - prioritization
---

# Site Type → SC Priority Matrix

**Purpose:** After fixing the AA baseline (55 mandatory SC), this reference identifies which *extra* SC matter most for a specific site type and audience. Not every SC is equally important to every site — this matrix helps the agent propose relevant enhancements, not a flat dump of 31 AAA criteria.

**How to use:** Look up the site type from the Site Profile (built in `interview-questions.md`), then look up the audience. Combine both lists. Propose each enhancement to the user with the *motivation* column — the user needs to understand *why* this matters for their context before agreeing to implement it.

---

## Site Type Priorities

### E-commerce

Focus: financial transactions, checkout flow, product browsing.

| SC | Name | Level | Motivation |
|---|---|---|---|
| 3.3.4 | Error Prevention (Legal, Financial) | AA | Users entering payment data need the chance to review and correct before submitting. Errors on financial forms can cost real money. |
| 3.3.7 ★ | Redundant Entry | A | Multi-step checkout should not re-ask for shipping address on the payment step. Users with motor or cognitive disabilities find repeated data entry exhausting. |
| 1.3.5 | Identify Input Purpose | AA | `autocomplete` on address and payment fields lets browsers and assistive tech fill data automatically — critical for users who struggle with typing. |
| 2.5.8 ★ | Target Size (Minimum) | AA | "Add to cart" and quantity buttons on mobile must be at least 24×24px. Small targets cause mis-taps, especially for users with tremor. |
| 1.4.10 | Reflow | AA | Product pages must work at 320px width without horizontal scroll. Many users zoom to 400% and mobile shoppers use small screens. |
| 3.3.1 | Error Identification | A | When checkout validation fails, say *what* failed ("credit card number is invalid"), not just "form has errors". |

**Recommended AAA:**

| SC | Name | Motivation |
|---|---|---|
| 2.5.5 | Target Size (Enhanced) | 44×44px targets on mobile product grids significantly reduce mis-taps for users with motor impairments. |
| 3.3.5 | Help | Provide contextual help for payment fields (e.g., "CVV is the 3-digit number on the back of your card"). |

---

### Healthcare / Medical

Focus: sensitive data, compliance, accessibility for patients with diverse abilities.

| SC | Name | Level | Motivation |
|---|---|---|---|
| 3.3.8 ★ | Accessible Authentication (Minimum) | AA | Patient portals with CAPTCHA or memorization requirements exclude users with cognitive disabilities. Use passkeys, email links, or copy-paste passwords. |
| 3.1.1 | Language of Page | A | Medical content in the wrong language is dangerous. Ensure `<html lang>` is correct and matches the content. |
| 1.4.3 | Contrast (Minimum) | AA | Medical instructions, dosage information, and appointment details must have ≥4.5:1 contrast. Low contrast on critical health info can cause real harm. |
| 3.3.1 | Error Identification | A | When a patient form has errors, the error must describe what is wrong ("Date of birth must be in DD/MM/YYYY format"). Ambiguous errors on health forms create real risk. |
| 3.3.4 | Error Prevention (Legal, Financial) | AA | Medical data submissions (appointments, prescriptions) should be reviewable before submission. |

**Recommended AAA:**

| SC | Name | Motivation |
|---|---|---|
| 1.4.6 | Contrast (Enhanced) | Many patients are elderly or have visual impairments. 7:1 contrast on critical medical information significantly improves readability. |
| 3.3.5 | Help | Contextual help for medical forms (e.g., "Your NHS number is on your appointment letter") reduces errors in sensitive data entry. |
| 3.1.5 | Reading Level | Medical content written simply (lower secondary education level) is more accessible to patients with cognitive disabilities and non-native speakers. |

---

### Government / Public Sector

Focus: legal obligation (typically A+AA mandatory), maximum audience diversity.

| SC | Name | Level | Motivation |
|---|---|---|---|
| 3.2.6 ★ | Consistent Help | A | Citizens must find help/contact mechanisms in the same location on every page. Government sites often have complex forms where users need support. |
| 2.4.1 | Bypass Blocks | A | Government sites with heavy navigation (department menus, sub-sites) need skip links. Users navigating with screen readers or keyboard would otherwise hear the full menu on every page. |
| 1.4.10 | Reflow | AA | Many citizens access government sites on mobile phones. Content must work at 320px width. |
| 3.3.7 ★ | Redundant Entry | A | Government forms are often multi-step (tax, benefits, registration). Do not re-ask for name, address, ID numbers already entered. |
| 2.4.5 | Multiple Ways | AA | Provide at least 2 ways to find content (e.g., site search + navigation + sitemap). Citizens with cognitive disabilities may not find content through navigation alone. |

**Recommended AAA:**

| SC | Name | Motivation |
|---|---|---|
| 3.1.5 | Reading Level | Government content should be understandable by citizens with lower literacy. Plain language is a legal requirement in many jurisdictions. |
| 2.4.10 | Section Headings | Long government documents benefit from section headings for navigation by screen reader users and for cognitive accessibility. |
| 1.4.6 | Contrast (Enhanced) | Public kiosks and outdoor mobile use require higher contrast. |

---

### SaaS Dashboard / Web Application

Focus: complex interactions, data density, keyboard power users.

| SC | Name | Level | Motivation |
|---|---|---|---|
| 2.1.1 | Keyboard | A | Dashboard users often prefer keyboard. Every feature — filters, dropdowns, data tables, actions — must work without a mouse. |
| 2.5.7 ★ | Dragging Movements | AA | Drag-and-drop for reordering, Kanban boards, or file uploads must have a single-pointer alternative (buttons, select menus). |
| 2.4.1 | Bypass Blocks | A | Dashboards with sidebar + topbar + breadcrumbs need skip links to the main content area. |
| 1.4.11 | Non-text Contrast | AA | Chart borders, icon-only buttons, and form field boundaries must have ≥3:1 contrast. Dashboards heavily rely on non-text visual information. |
| 4.1.3 | Status Messages | AA | Loading states, save confirmations, error notifications must be announced to screen readers via `aria-live`. Dashboard users who can't see the screen miss these status updates otherwise. |
| 1.3.1 | Info and Relationships | A | Data tables need `<th>`, `scope`, and `<caption>`. Complex tables need `headers` attribute. Screen readers cannot make sense of unlabeled grid data. |

**Recommended AAA:**

| SC | Name | Motivation |
|---|---|---|
| 2.4.10 | Section Headings | Complex dashboards benefit from heading structure (h2 for panels, h3 for sections) for screen reader navigation. |
| 2.1.3 | Keyboard (No Exception) | Power users rely exclusively on keyboard. Every function, including usually mouse-only features, should work with keyboard. |

---

### Blog / Content Site

Focus: reading experience, images, media, navigation.

| SC | Name | Level | Motivation |
|---|---|---|---|
| 1.1.1 | Non-text Content | A | Blog images need meaningful alt text — not "image" or "photo.jpg". Decorative images need `alt=""`. This is the single most common violation on content sites. |
| 1.4.3 | Contrast (Minimum) | AA | Body text contrast is critical for long-form reading. Light gray on white (#999 on #fff = 2.8:1) fails and is very common on blog themes. |
| 2.4.1 | Bypass Blocks | A | Blog sites with sidebar, header, footer, comments — readers need a skip link to get to the article content. |
| 3.1.1 | Language of Page | A | Set `<html lang>` correctly. Blog CMS themes often ship with wrong or missing lang attribute. |
| 1.4.10 | Reflow | AA | Blog readers on mobile or zoomed browsers must not get horizontal scroll. Single-column reflow is essential for reading. |

**Recommended AAA:**

| SC | Name | Motivation |
|---|---|---|
| 1.2.2 | Captions (Prerecorded) | If the blog has video content, captions make it accessible to deaf users and those in noisy/quiet environments (not strictly AAA — AA for video, but often missed). |
| 3.1.5 | Reading Level | Aim for clear, simple language — especially on technical blogs that may be read by non-native speakers. |

---

### Educational Platform

Focus: learning content, multimedia, diverse learners.

| SC | Name | Level | Motivation |
|---|---|---|---|
| 1.2.2 | Captions (Prerecorded) | AA | Course videos *must* have captions. Deaf students and non-native speakers rely on them. This is non-negotiable for educational content. |
| 1.2.5 | Audio Description (Prerecorded) | AA | Videos that show visual content not described in audio (e.g., diagrams on a whiteboard) need audio descriptions or an alternative text transcript. |
| 1.3.1 | Info and Relationships | A | Course structure (lessons, sections, quizzes) must use headings, lists, and landmarks so screen reader users can navigate the curriculum. |
| 3.1.1 | Language of Page | A | Course content language must match `<html lang>`. Multi-language courses need `lang` attribute on foreign-language sections (SC 3.1.2). |
| 3.3.1 | Error Identification | A | Quiz and assignment error feedback must describe *what* is wrong, not just "incorrect answer". |

**Recommended AAA:**

| SC | Name | Motivation |
|---|---|---|
| 1.2.3 | Audio Description or Media Alternative | Provide full transcripts of all video content. Students with deafblindness can access content through braille displays. |
| 3.1.2 | Language of Parts | Multi-language courses (e.g., language learning apps) must mark foreign-language words with `lang` attribute. |
| 1.2.8 | Media Alternative (Prerecorded) | Full text alternative for all video content, allowing students to study at their own pace with any assistive technology. |

---

### Mobile-First Application

Focus: touch interactions, small screens, variable conditions.

| SC | Name | Level | Motivation |
|---|---|---|---|
| 2.5.1 | Pointer Gestures | A | Multi-finger gestures (pinch, two-finger swipe) must have single-pointer alternatives. Users with motor disabilities may only be able to use one finger. |
| 2.5.8 ★ | Target Size (Minimum) | AA | Interactive targets must be at least 24×24px. On mobile, smaller targets cause frequent mis-taps for all users, especially those with tremor or large fingers. |
| 1.4.10 | Reflow | AA | Content must work at 320px width. This is the native viewport for mobile — no horizontal scrolling except for complex data tables. |
| 2.5.4 | Motion Actuation | A | "Shake to undo" or tilt controls must have a button alternative. Users with motor disabilities may trigger motions accidentally or be unable to perform them. |
| 1.4.4 | Resize Text | AA | Text must be resizable up to 200% without loss of content. Mobile users with low vision use system font size settings. |

**Recommended AAA:**

| SC | Name | Motivation |
|---|---|---|
| 2.5.5 | Target Size (Enhanced) | 44×44px targets on mobile are recommended by Apple and Google HIG. Reduces errors for all users, essential for users with motor impairments. |
| 1.4.8 | Visual Presentation | User-configurable text (line height, letter spacing, justification) benefits mobile reading experience. |

---

### App for Elderly Users

Focus: large targets, high contrast, simple interaction, forgiveness.

| SC | Name | Level | Motivation |
|---|---|---|---|
| 1.4.3 | Contrast (Minimum) | AA | Minimum 4.5:1, but aim for 7:1 where possible. Age-related vision decline makes low contrast text very difficult to read. |
| 2.5.8 ★ | Target Size (Minimum) | AA | 24×24px minimum, but strongly recommend 44×44px (AAA). Older users often have reduced fine motor control and larger fingers. |
| 1.4.4 | Resize Text | AA | Support up to 200% zoom. Many elderly users increase browser or system font size. |
| 3.3.1 | Error Identification | A | Clearly describe errors. Elderly users are more anxious about making mistakes with technology — unclear error messages increase confusion and abandonment. |
| 3.3.7 ★ | Redundant Entry | A | Do not re-ask for data already entered. Memory-related challenges are common in older adults. |

**Recommended AAA:**

| SC | Name | Motivation |
|---|---|---|
| 1.4.6 | Contrast (Enhanced) | 7:1 contrast ratio addresses age-related vision changes (lens yellowing, reduced contrast sensitivity). |
| 2.5.5 | Target Size (Enhanced) | 44×44px targets reduce errors significantly for users with age-related tremor and arthritis. |
| 3.1.5 | Reading Level | Simple language (lower secondary level) benefits users with age-related cognitive decline and those less comfortable with technology. |
| 3.3.5 | Help | Contextual help text reduces anxiety and supports independent use for users who are less tech-confident. |

---

## Audience-Specific SC Priorities

Use this section when the Site Profile indicates a specific audience need beyond site type.

### Users with Motor Disabilities

Primary concern: keyboard access, pointer accuracy, gesture alternatives.

| SC | Name | Level | Why critical for this audience |
|---|---|---|---|
| 2.1.1 | Keyboard | A | May use keyboard, switch, or mouth stick exclusively |
| 2.1.2 | No Keyboard Trap | A | Cannot escape traps without mouse |
| 2.5.7 ★ | Dragging Movements | AA | Cannot perform drag operations |
| 2.5.8 ★ | Target Size (Minimum) | AA | Small targets cause mis-clicks with limited motor control |
| 2.5.1 | Pointer Gestures | A | Cannot perform multi-finger gestures |
| 2.5.4 | Motion Actuation | A | May trigger motion accidentally or cannot perform it |

### Users with Visual Disabilities

Primary concern: screen reader support, contrast, zoom.

| SC | Name | Level | Why critical for this audience |
|---|---|---|---|
| 1.1.1 | Non-text Content | A | Screen reader users hear alt text instead of seeing images |
| 1.3.1 | Info and Relationships | A | Screen readers build a DOM-based accessibility tree — structure must be semantic |
| 4.1.2 | Name, Role, Value | A | Custom widgets must expose name/role/state to assistive tech |
| 4.1.3 | Status Messages | AA | Dynamic changes must be announced via `aria-live` |
| 1.4.3 | Contrast (Minimum) | AA | Users with low vision rely on contrast to read |
| 1.4.11 | Non-text Contrast | AA | Icons, borders, and form controls must be visible |

### Users with Cognitive Disabilities

Primary concern: simple language, consistent navigation, error forgiveness.

| SC | Name | Level | Why critical for this audience |
|---|---|---|---|
| 3.3.1 | Error Identification | A | Clear error messages reduce confusion and anxiety |
| 3.3.3 | Error Suggestion | AA | Suggesting corrections helps users who struggle with what went wrong |
| 3.3.7 ★ | Redundant Entry | A | Re-asking for data is confusing and exhausting for memory difficulties |
| 3.3.8 ★ | Accessible Authentication | AA | Cognitive function tests (CAPTCHA puzzles) exclude these users |
| 3.2.6 ★ | Consistent Help | A | Help in a predictable location reduces cognitive load |
| 3.1.1 | Language of Page | A | Correct language helps text-to-speech and simplification tools |
| 2.2.1 | Timing Adjustable | A | Users who process slowly must be able to extend time limits |

### Users Who Are Deaf or Hard of Hearing

Primary concern: captions, visual alternatives to audio.

| SC | Name | Level | Why critical for this audience |
|---|---|---|---|
| 1.2.1 | Audio-only and Video-only | A | Pre-recorded audio needs a transcript |
| 1.2.2 | Captions (Prerecorded) | A | Pre-recorded video needs synchronized captions |
| 1.2.4 | Captions (Live) | AA | Live video needs real-time captions |
| 1.4.1 | Use of Color | A | Audio alerts paired with color need a visual text alternative |

### Screen Reader Users (power users)

Primary concern: semantic structure, ARIA correctness, efficient navigation.

| SC | Name | Level | Why critical for this audience |
|---|---|---|---|
| 1.1.1 | Non-text Content | A | Alt text is their image experience |
| 1.3.1 | Info and Relationships | A | Heading hierarchy = their navigation table of contents |
| 4.1.2 | Name, Role, Value | A | Custom widgets must expose correct ARIA semantics |
| 4.1.3 | Status Messages | AA | Dynamic content must be announced — they can't see visual changes |
| 2.4.4 | Link Purpose (In Context) | A | "Click here" repeated 20 times is useless in a links list |
| 2.4.1 | Bypass Blocks | A | Skip links let them jump past navigation they've already heard |

---

## Combining Type + Audience

When building the enhancement list for the Enhance phase:

1. Look up the **site type** → get the site-type SC list
2. Look up the **audience** (if specific) → get the audience-specific SC list
3. **Merge** both lists, removing duplicates
4. **Sort** by: mandatory level (A first, then AA), then by relevance to profile
5. For any SC that appears in **both** lists, mark it as **high priority**
6. Present to the user with motivation from the relevant table above

This combined, prioritized list is the input for the Enhance phase of `audit-fix-enhance.md`.
