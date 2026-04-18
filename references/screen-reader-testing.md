# Screen Reader Testing Protocol

Step-by-step manual testing procedures for the three major screen readers.
Use this reference during **Phase 4 (Validate)** of `workflows/audit-fix-enhance.md`
and whenever `[MANUAL]` criteria appear in `testing/validation-scenarios.md`.

**Why this matters:** axe-core automates only 10% of WCAG SC. The remaining 80%
require manual verification — screen reader testing is the most critical manual
test method after keyboard-only navigation.

---

## Quick Setup

| Screen Reader | OS | Browser | Cost | Download |
|---|---|---|---|---|
| **NVDA** | Windows | Firefox (primary), Chrome | Free | https://www.nvaccess.org/download/ |
| **VoiceOver** | macOS / iOS | Safari (required) | Built-in | System Preferences → Accessibility |
| **JAWS** | Windows | Chrome (primary), Edge | Licensed (40-min free mode) | https://www.freedomscientific.com/products/software/jaws/ |
| **TalkBack** | Android | Chrome | Built-in | Settings → Accessibility |

**Minimum coverage for AA conformance:** Test with at minimum **2 screen readers**
on different OS/browser combinations. Recommended: NVDA + Firefox, VoiceOver + Safari.

**iOS-specific quirks:** Safari/WebKit handles ARIA differently from Chrome/Firefox.
See `references/ios-safari-patterns.md` for Safari ARIA compatibility table,
Smart Invert, Dynamic Type, and VoiceOver advanced features.

---

## Essential Keyboard Shortcuts

### NVDA (Windows)

| Action | Shortcut |
|---|---|
| Start/Stop | `Ctrl + Alt + N` |
| Stop speaking | `Ctrl` |
| Next element | `Tab` (interactive) / `↓` (browse mode) |
| Headings list | `Insert + F7` |
| Next heading | `H` |
| Next landmark | `D` |
| Next form field | `F` |
| Read current line | `Insert + ↑` |
| Toggle browse/focus mode | `Insert + Space` |
| Read from cursor | `Insert + ↓` |

### VoiceOver (macOS)

| Action | Shortcut |
|---|---|
| Start/Stop | `Cmd + F5` |
| VO modifier (VO) | `Ctrl + Option` |
| Next element | `VO + →` |
| Previous element | `VO + ←` |
| Activate | `VO + Space` |
| Rotor (navigate by type) | `VO + U` |
| Next heading | `VO + Cmd + H` |
| Web dialog interact | `VO + Shift + ↓` |
| Read from cursor | `VO + A` |

### VoiceOver (iOS)

| Action | Gesture |
|---|---|
| Toggle | Triple-click Home / Side button |
| Next element | Swipe right |
| Previous element | Swipe left |
| Activate | Double-tap |
| Rotor | Two-finger rotate |
| Scroll | Three-finger swipe |

### TalkBack (Android)

| Action | Gesture |
|---|---|
| Toggle | Hold Volume Up + Volume Down 3 sec (or Settings → Accessibility) |
| Next element | Swipe right |
| Previous element | Swipe left |
| Activate | Double-tap |
| Scroll forward | Two-finger swipe up |
| Scroll backward | Two-finger swipe down |
| Home screen | Two-finger swipe up then left |
| Back | Two-finger swipe down then left |
| TalkBack menu | Three-finger tap (or swipe down then right) |
| Reading controls (≈Rotor) | Swipe up then down / down then up to cycle; swipe right/left to navigate |
| Read from next item | Three-finger tap then swipe right |
| Stop speech | Single-finger tap |
| Open local context menu | Swipe up then right |
| Next heading | Reading controls → "Headings" → swipe right |
| Next landmark | Reading controls → "Landmarks" → swipe right |
| Next link | Reading controls → "Links" → swipe right |
| Next form field | Reading controls → "Controls" → swipe right |
| Edit text | Double-tap and hold to select; use volumekeys or swipe to move cursor |

### JAWS (Windows)

| Action | Shortcut |
|---|---|
| Next element | `Tab` / `↓` |
| Headings list | `Insert + F6` |
| Next heading | `H` |
| Next landmark | `R` (or `;` in newer) |
| Forms mode on/off | `Enter` on form field / `Esc` |
| Read current line | `Insert + ↑` |
| Virtual cursor | `Insert + Z` |

---

## Test Protocol — 7 Steps

Run these steps on every page/component under test. Document each result.

### Step 1: Page Load Announcement

**What to check:** When the page loads, the screen reader should announce:
- [ ] Page title (SC 2.4.2)
- [ ] Language (correct speech synthesis, SC 3.1.1)
- [ ] No auto-playing audio that can't be stopped (SC 1.4.2)

**How:** Navigate to the page. Listen to the first announcement.
**NVDA:** Page title is announced automatically on load.
**VoiceOver:** `VO + F2` to read the window title.

### Step 2: Landmark Navigation

**What to check:**
- [ ] `<main>`, `<nav>`, `<header>`, `<footer>`, `<aside>` are announced (SC 1.3.1)
- [ ] Each `<nav>` has a unique `aria-label` (SC 1.3.1)
- [ ] Skip link works and moves focus to main content (SC 2.4.1)

**How:**
- **NVDA:** Press `D` to jump between landmarks. `Insert + F7` → Landmarks tab.
- **VoiceOver:** `VO + U` → Landmarks in rotor.
- **JAWS:** Press `R` to jump between landmarks.

### Step 3: Heading Structure

**What to check:**
- [ ] Headings exist and are logical h1 → h2 → h3 (SC 1.3.1, 2.4.6)
- [ ] Exactly one `<h1>` per page (best practice)
- [ ] No heading levels skipped (SC 1.3.1)
- [ ] Heading text is descriptive (SC 2.4.6)

**How:**
- **NVDA:** `Insert + F7` → Headings tab. Or press `H` to walk through headings.
- **VoiceOver:** `VO + U` → Headings in rotor.
- **JAWS:** `Insert + F6` for headings list.

### Step 4: Interactive Elements

**What to check for EACH interactive element:**
- [ ] **Name:** Announced with a meaningful label (SC 4.1.2, 1.3.1)
- [ ] **Role:** Announced correctly (button, link, checkbox, etc.) (SC 4.1.2)
- [ ] **State:** Current state announced (expanded/collapsed, checked/unchecked, selected) (SC 4.1.2)
- [ ] **Keyboard operable:** Can activate with Enter/Space, Tab to reach (SC 2.1.1)
- [ ] **No keyboard trap:** Can Tab away from element (SC 2.1.2)

**How:** Tab through all interactive elements. For each one, note:
1. What the screen reader says (name + role + state)
2. Whether Enter/Space activates it
3. Whether Tab moves to the next element

### Step 5: Forms

**What to check:**
- [ ] Each input has an announced label (SC 3.3.2, 1.3.1)
- [ ] Required fields are announced as required (SC 3.3.2)
- [ ] Error messages are announced when they appear (SC 3.3.1, 4.1.3)
- [ ] Error messages identify which field has the error (SC 3.3.1)
- [ ] `aria-invalid="true"` is set and announced on invalid fields (SC 3.3.1)
- [ ] `aria-describedby` links error text to the field (SC 3.3.1)
- [ ] `autocomplete` values are present on identity fields (SC 1.3.5)
- [ ] Instructions are announced before the form, not just after (SC 3.3.2)

**How:** Tab through form fields. Fill in invalid data to trigger errors.
Listen for label, required state, and error announcements.

### Step 6: Dynamic Content

**What to check:**
- [ ] Status messages use `role="status"` or `role="alert"` (SC 4.1.3)
- [ ] Toast/notification text is announced without moving focus (SC 4.1.3)
- [ ] Modal dialog: focus moves into dialog on open (SC 2.4.3)
- [ ] Modal dialog: focus trapped inside while open (SC 2.1.2)
- [ ] Modal dialog: focus returns to trigger on close (SC 2.4.3)
- [ ] Modal dialog: `aria-modal="true"` hides background from AT (SC 4.1.2)
- [ ] Expanded/collapsed sections announce state change (SC 4.1.2)

**How:** Trigger each dynamic content update. Listen for announcements.
For modals: open, Tab through, close, verify focus return.

### Step 7: Images and Media

**What to check:**
- [ ] Informative images have descriptive alt text announced (SC 1.1.1)
- [ ] Decorative images are NOT announced (`alt=""` or `aria-hidden="true"`) (SC 1.1.1)
- [ ] SVG icons have accessible names or are hidden from AT (SC 1.1.1)
- [ ] Video has captions available (SC 1.2.2) — check caption button
- [ ] Audio-only has a transcript link (SC 1.2.1)

**How:** Navigate to images with arrow keys. Check if alt text is read.
For media, verify caption controls are keyboard-operable.

---

## Report Template

```markdown
## Screen Reader Test Report

**Page/Component:** [name]
**Date:** [date]
**Tester:** [name]
**Screen Readers Used:** [e.g., NVDA 2024.1 + Firefox 122, VoiceOver macOS 14 + Safari 17]

### Results

| Step | Test | Pass/Fail | Notes |
|---|---|---|---|
| 1 | Page title announced | ✅ | "My App — Home" |
| 1 | Correct language | ✅ | English synthesis |
| 2 | Landmarks navigable | ⚠️ | nav missing aria-label |
| ... | ... | ... | ... |

### Issues Found

| # | SC | Severity | Description | Element |
|---|---|---|---|---|
| 1 | 1.3.1 | Serious | nav landmark missing aria-label | `<nav>` in header |
| ... | ... | ... | ... | ... |

### Summary

- Tests passed: X / Y
- Critical issues: N
- Recommendation: [pass / fix and retest]
```

---

## Common Pitfalls

1. **Testing only with one screen reader.** NVDA, VoiceOver, and JAWS handle
   ARIA differently — a widget can pass in one and fail in another.
2. **Testing only in browse/scan mode.** Switch to forms/focus mode to test
   form interactions (NVDA: `Insert + Space`; JAWS: `Enter` in form).
3. **Ignoring mobile.** VoiceOver on iOS and TalkBack on Android have different
   interaction models (gesture-based). Test touch interfaces on actual devices.
4. **Not testing with actual content.** Screen readers behave differently with
   empty containers, single-character labels, or very long text.
5. **Assuming `aria-label` always works.** Some elements don't support naming
   from `aria-label` (e.g., `<div>`, `<span>` without a role). Check WAI-ARIA
   1.2 naming rules.

---

## Mobile Testing Protocol

Run **on real devices** (emulators do not accurately simulate accessibility APIs).
Minimum: one iOS device (VoiceOver + Safari) and one Android device (TalkBack + Chrome).

### Prerequisites

- [ ] iOS: enable VoiceOver (Settings → Accessibility → VoiceOver)
- [ ] Android: enable TalkBack (Settings → Accessibility → TalkBack)
- [ ] Connect device to same network as dev server, or use remote debugging
- [ ] iOS: Safari Web Inspector (Settings → Safari → Advanced → Web Inspector)
- [ ] Android: Chrome `chrome://inspect/#devices` with USB debugging

### Step M1: Touch Target Verification

**Covers:** SC 2.5.8★ (AA ≥24×24 CSS px), SC 2.5.5 (AAA ≥44×44 CSS px)

1. Open page on mobile device
2. For each interactive element (button, link, input, checkbox):
   - [ ] Target is at least 24×24 CSS pixels
   - [ ] Adjacent targets have ≥8px spacing (or inline exception applies)
3. Pay special attention to: icon buttons, nav links, pagination, footer links

**How to measure:** Use browser DevTools (remote inspect) → select element → check computed width/height. Or use Chrome Lighthouse "Tap targets" audit.

### Step M2: Screen Reader Gesture Navigation

**Covers:** SC 4.1.2, 1.3.1, 2.1.1, 2.4.6

#### iOS (VoiceOver + Safari)
1. Swipe right through all page elements — verify each announces name + role
2. Use rotor (two-finger rotate) → "Headings" → swipe down: verify heading hierarchy
3. Use rotor → "Landmarks" → swipe down: verify `<main>`, `<nav>` are listed
4. Use rotor → "Form Controls" → swipe down: verify labels are announced
5. Double-tap buttons and links — verify activation works
6. Open modal/dialog — verify focus moves inside; swipe cycle stays within dialog

#### Android (TalkBack + Chrome)
1. Swipe right through all page elements — verify each announces name + role
2. Use reading controls (swipe down then up) → cycle to "Headings" → swipe right: verify heading hierarchy
3. Use reading controls → "Landmarks" → swipe right: verify landmarks are listed
4. Use reading controls → "Controls" → swipe right: verify labels and states
5. Double-tap buttons and links — verify activation works
6. Open modal/dialog — verify focus trapping works with swipe navigation

### Step M3: Form Interaction

**Covers:** SC 3.3.1, 3.3.2, 1.3.5, 3.3.8★

1. Navigate to a form using screen reader gestures
2. For each input:
   - [ ] Label is announced when field receives focus
   - [ ] Required state announced ("required" or "mandatory")
   - [ ] `autocomplete` values trigger OS autofill (name, email, address, etc.)
3. Submit with invalid data:
   - [ ] Error messages are announced (check `role="alert"` or `aria-live`)
   - [ ] Error identifies which field failed
4. Login/signup forms:
   - [ ] Password manager/autofill works (no blocks via `autocomplete="off"`)
   - [ ] No CAPTCHA puzzle that requires visual/audio cognition (SC 3.3.8★)

### Step M4: Orientation and Zoom

**Covers:** SC 1.3.4, 1.4.4, 1.4.10

1. Rotate device portrait ↔ landscape:
   - [ ] Content reflows correctly in both orientations
   - [ ] No orientation lock (unless essential, e.g., piano app)
2. Increase system font size (Settings → Display → Font size → largest):
   - [ ] Text scales; no truncation or overlap
   - [ ] Buttons and controls remain usable
3. Pinch-zoom to 200%:
   - [ ] No content loss
   - [ ] No `user-scalable=no` or `maximum-scale=1` in viewport meta

### Step M5: Gesture Alternatives

**Covers:** SC 2.5.1, 2.5.2, 2.5.4, 2.5.7★

1. Identify multi-pointer or path-based gestures (pinch, swipe-to-delete, drag):
   - [ ] Each has a single-pointer alternative (button, select, etc.)
2. Test pointer cancellation:
   - [ ] Actions fire on `touchend`/`pointerup`, not `touchstart`/`pointerdown`
   - [ ] User can drag finger away from target to cancel
3. Test motion actuation (shake, tilt):
   - [ ] Button alternative exists for each motion action
   - [ ] Motion can be disabled in settings

### Step M6: Dynamic Content & Live Regions

**Covers:** SC 4.1.3, 2.4.3

1. Trigger toast/notification — verify screen reader announces it:
   - [ ] VoiceOver: interrupts current speech or announces on next gesture
   - [ ] TalkBack: announces live region content
2. Open/close accordion, tab panel, dropdown:
   - [ ] State change announced ("expanded"/"collapsed")
3. Open modal:
   - [ ] Focus moves to dialog on open
   - [ ] Swipe navigation confined to dialog content
   - [ ] On close, focus returns to trigger element

### Step M7: System Accessibility Settings

**Covers:** SC 1.4.3, 1.4.12, 2.3.1

1. Enable **dark mode** (Settings → Display):
   - [ ] Text remains readable; contrast ratios maintained
   - [ ] No invisible elements (same-color text/background)
2. Enable **reduce motion** (iOS: Settings → Accessibility → Motion → Reduce Motion / Android: Settings → Accessibility → Remove animations):
   - [ ] Animations are reduced or disabled
   - [ ] No essential information conveyed only via animation
3. Enable **bold text** (iOS) or **high contrast text** (Android):
   - [ ] Layout does not break; no overflow/clipping

---

### Mobile Test Report Template

```markdown
## Mobile Screen Reader Test Report

**Page/Component:** [name]
**Date:** [date]
**Tester:** [name]
**Devices:**
- iOS: [model], [iOS version], VoiceOver + Safari
- Android: [model], [Android version], TalkBack + Chrome

### Results

| Step | Test | iOS | Android | Notes |
|---|---|---|---|---|
| M1 | Touch targets ≥24px | ✅ | ✅ | All targets measured |
| M2 | Screen reader navigation | ✅ | ⚠️ | TalkBack: missing landmark on nav |
| M3 | Form labels announced | ✅ | ✅ | |
| M4 | Orientation reflow | ✅ | ✅ | |
| M4 | System font scaling | ⚠️ | ✅ | iOS: text clipped in card component |
| M5 | Gesture alternatives | ✅ | ✅ | |
| M6 | Toast announcement | ✅ | ❌ | TalkBack: aria-live not picked up |
| M7 | Dark mode contrast | ✅ | ✅ | |
| M7 | Reduce motion | ✅ | ✅ | |

### Issues Found

| # | SC | Severity | Description | Platform |
|---|---|---|---|---|
| 1 | 4.1.3 | Serious | Toast not announced by TalkBack | Android |
| ... | ... | ... | ... | ... |

### Summary

- iOS tests passed: X / Y
- Android tests passed: X / Y
- Cross-platform issues: N
- Recommendation: [pass / fix and retest]
```
