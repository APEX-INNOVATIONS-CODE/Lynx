# SC Dependencies & Co-Activation Clusters

When one Success Criterion is violated, related SC are often violated too.
Use these clusters to **expand your audit scope**: if you find one failure,
proactively check every SC in the same cluster.

---

## 1. Form Cluster (highest co-occurrence)

A form violation rarely comes alone. If any SC below fails, check them all.

| SC | Name | Level | Why it co-fires |
|---|---|---|---|
| 1.3.1 | Info and Relationships | A | Missing `<label>` means structure is broken |
| 1.3.5 | Identify Input Purpose | AA | If label is wrong, `autocomplete` is likely missing too |
| 3.3.1 | Error Identification | A | No label → no way to identify which field has the error |
| 3.3.2 | Labels or Instructions | A | Directly requires visible labels |
| 3.3.3 | Error Suggestion | AA | Error messages often missing alongside labels |
| 3.3.7★ | Redundant Entry | A | Multi-step forms that lack labels also repeat fields |
| 4.1.2 | Name, Role, Value | A | Missing label = missing accessible name |

**Trigger:** Any `<input>`, `<select>`, `<textarea>` without a visible `<label>`.

---

## 2. Focus & Keyboard Cluster

Keyboard failures cascade. If focus is invisible, traps are likely too.

| SC | Name | Level | Why it co-fires |
|---|---|---|---|
| 2.1.1 | Keyboard | A | Element not reachable by keyboard |
| 2.1.2 | No Keyboard Trap | A | Custom widget traps focus if keyboard wasn't tested |
| 2.4.3 | Focus Order | A | Tab order wrong when custom widgets skip natural flow |
| 2.4.7 | Focus Visible | AA | `outline: none` without `:focus-visible` replacement |
| 2.4.11★ | Focus Not Obscured (Min) | AA | Sticky headers/footers cover focused element |
| 4.1.2 | Name, Role, Value | A | Div-as-button has no role, no keyboard behavior |

**Trigger:** `outline: none` in CSS, `<div>` with click handler, custom dropdown/modal.

---

## 3. Color & Contrast Cluster

Color issues come in pairs: if contrast fails, color-alone likely fails too.

| SC | Name | Level | Why it co-fires |
|---|---|---|---|
| 1.4.1 | Use of Color | A | Error shown only in red = color alone |
| 1.4.3 | Contrast (Minimum) | AA | Text fails 4.5:1 ratio |
| 1.4.11 | Non-text Contrast | AA | Icons/borders fail 3:1 ratio |
| 1.4.6 | Contrast (Enhanced) | AAA | If 4.5:1 barely passes, 7:1 fails |

**Trigger:** Any contrast finding, error styling, status indicators.

---

## 4. Image & Media Cluster

Missing alt text signals a project that neglected all media accessibility.

| SC | Name | Level | Why it co-fires |
|---|---|---|---|
| 1.1.1 | Non-text Content | A | `<img>` without `alt` |
| 1.2.1 | Audio-only / Video-only | A | Pre-recorded media without alternative |
| 1.2.2 | Captions (Prerecorded) | A | Video without captions |
| 1.2.3 | Audio Description or Alt | A | Video relies only on visuals |
| 1.2.5 | Audio Description | AA | No audio description track |
| 1.4.5 | Images of Text | AA | Using image instead of styled text |

**Trigger:** Any `<img>` without `alt`, any `<video>` or `<audio>` element.

---

## 5. Language Cluster

If `lang` is wrong or missing, all language-dependent SC fail.

| SC | Name | Level | Why it co-fires |
|---|---|---|---|
| 3.1.1 | Language of Page | A | Missing `<html lang>` |
| 3.1.2 | Language of Parts | AA | Inline foreign text without `lang` attribute |
| 1.3.1 | Info and Relationships | A | Screen readers mis-pronounce content |

**Trigger:** Missing `<html lang>`, multilingual content on same page.

---

## 6. Navigation Cluster

Navigation issues compound — if skip link is missing, heading structure often is too.

| SC | Name | Level | Why it co-fires |
|---|---|---|---|
| 2.4.1 | Bypass Blocks | A | No skip link |
| 2.4.2 | Page Titled | A | Generic or missing `<title>` |
| 2.4.4 | Link Purpose (In Context) | A | "Click here" links |
| 2.4.6 | Headings and Labels | AA | Non-descriptive headings |
| 1.3.1 | Info and Relationships | A | Heading hierarchy broken (h1→h3 skip) |
| 3.2.3 | Consistent Navigation | AA | Nav order changes between pages |
| 3.2.6★ | Consistent Help | A | Help link position varies |

**Trigger:** No `<h1>`, heading level skip, no skip link, generic link text.

---

## 7. Authentication Cluster (New in WCAG 2.2)

Auth flows are a hotspot for the new WCAG 2.2 criteria.

| SC | Name | Level | Why it co-fires |
|---|---|---|---|
| 3.3.8★ | Accessible Auth (Minimum) | AA | CAPTCHA or cognitive test required |
| 3.3.9★ | Accessible Auth (Enhanced) | AAA | No paste allowed in password field |
| 3.3.7★ | Redundant Entry | A | User re-enters data across steps |
| 1.3.5 | Identify Input Purpose | AA | Login fields without `autocomplete` |
| 2.2.1 | Timing Adjustable | A | Session timeout without warning |

**Trigger:** Login form, CAPTCHA, multi-step registration, session timeout.

---

## 8. Touch & Pointer Cluster (New in WCAG 2.2)

Mobile and touch interfaces trigger a specific set of SC.

| SC | Name | Level | Why it co-fires |
|---|---|---|---|
| 2.5.1 | Pointer Gestures | A | Complex gesture without single-pointer alternative |
| 2.5.2 | Pointer Cancellation | A | Action fires on down instead of up |
| 2.5.4 | Motion Actuation | A | Shake-to-undo without button alternative |
| 2.5.7★ | Dragging Movements | AA | Drag-only interaction without click alternative |
| 2.5.8★ | Target Size (Minimum) | AA | Targets smaller than 24×24px |

**Trigger:** Drag-and-drop, sortable lists, swipe gestures, small buttons.

---

## Co-Activation Matrix

When auditing, use this quick-reference: if you find a failure in row X,
check all clusters marked ●.

| Finding ↓ / Check → | Form | Focus | Color | Image | Lang | Nav | Auth | Touch |
|---|---|---|---|---|---|---|---|---|
| Missing label | ● | | | | | | | |
| outline: none | | ● | | | | | | |
| Contrast fail | | | ● | | | | | |
| Missing alt | | | | ● | | | | |
| No html lang | | | | | ● | ● | | |
| No skip link | | | | | | ● | | |
| Login/CAPTCHA | ● | | | | | | ● | |
| Drag-only | | ● | | | | | | ● |
| Small targets | | | | | | | | ● |
| Heading skip | | | | | | ● | | |

---

★ = New in WCAG 2.2
