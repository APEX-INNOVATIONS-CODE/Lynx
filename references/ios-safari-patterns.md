---
name: ios-safari-patterns
applyTo: "**/*.css, **/*.scss, **/*.html, **/*.tsx, **/*.jsx, **/*.vue, **/*mobile*, **/*touch*, **/*ios*, **/*safari*, **/*viewport*"
description: "iOS Safari accessibility patterns and WebKit quirks. USE THIS SKILL whenever you build or audit a responsive/mobile web site, work with CSS that affects iOS Safari, set viewport meta tags, handle touch interactions, style form inputs on mobile, use position:fixed with virtual keyboard, or test with VoiceOver on iOS. Covers: input zoom prevention (font-size <16px), safe-area insets (notch/Dynamic Island), Safari ARIA compatibility quirks, Smart Invert/Classic Invert, -webkit- CSS properties, position:fixed + keyboard, Dynamic Type, VoiceOver advanced features, Switch Control, Voice Control, and native iOS input controls. If the site will be viewed on an iPhone or iPad — this skill applies."
globs:
  - "**/*.css"
  - "**/*.scss"
  - "**/*.html"
  - "**/*.tsx"
  - "**/*.jsx"
  - "**/*.vue"
  - "**/*mobile*"
  - "**/*touch*"
  - "**/*ios*"
  - "**/*safari*"
  - "**/*viewport*"
tags:
  - accessibility
  - wcag22
  - ios
  - safari
  - mobile
  - webkit
---

# iOS Safari — Accessibility Patterns & Quirks

iOS Safari (WebKit) has unique behaviors that affect WCAG conformance.
These patterns supplement the general mobile guidance in
`skills/wcag-operable/GL-2.5-input-modalities.md` and the testing protocol in
`references/screen-reader-testing.md`.

**Scope:** Web content served on iOS Safari. Does not cover native iOS apps
(UIKit/SwiftUI) or non-Safari iOS browsers (which all use WebKit under the hood
per App Store policy).

**Load this file when:**
- Building or auditing a site with mobile/responsive design
- Debugging iOS-specific accessibility bugs
- Reviewing CSS for WebKit-specific properties
- Testing with VoiceOver on iOS

---

## 1. Input Zoom Prevention (font-size < 16px)

**SC:** 1.4.4 (Resize Text)
**Impact:** High — affects every form on iOS

iOS Safari automatically zooms the viewport when a user taps an `<input>`,
`<select>`, or `<textarea>` with a computed `font-size` below 16px. The page
zooms in and does **not** zoom back out, leaving the user with an unexpectedly
magnified view.

### The Rule

All focusable form elements must have a computed `font-size` of at least **16px**
on iOS viewports.

```css
/* ❌ Triggers auto-zoom on iOS */
input, select, textarea {
  font-size: 14px;
}

/* ✅ Prevents auto-zoom */
input, select, textarea {
  font-size: 16px; /* or 1rem when html { font-size: 16px } */
}

/* ✅ Alternative: set base size and use rem */
html { font-size: 16px; }
input, select, textarea { font-size: 1rem; }
```

### Why Not Just `maximum-scale`?

Using `maximum-scale=1` in the viewport meta **blocks user zoom** — this violates
SC 1.4.4 and is a worse accessibility failure than the auto-zoom. Always use font
size, never viewport restrictions.

### Detection

- Manual: tap into an input on iOS → page should not zoom
- axe-core: does **not** detect this (no rule exists)
- CSS lint: flag `font-size` < 16px on `input`, `select`, `textarea` elements

---

## 2. Safe Area Insets (Notch / Dynamic Island / Home Indicator)

**SC:** 1.4.10 (Reflow), 2.5.8★ (Target Size)
**Impact:** High — affects all iPhone X+ devices (2017 onward)

Modern iPhones have non-rectangular displays. Content placed in the notch,
Dynamic Island, or home indicator area is clipped or unreachable.

### The Rule

Use `env(safe-area-inset-*)` to protect interactive elements and critical content.

```html
<!-- Required: enable safe area behavior -->
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
```

```css
/* ✅ Protect content from notch and home indicator */
body {
  padding-top: env(safe-area-inset-top);
  padding-right: env(safe-area-inset-right);
  padding-bottom: env(safe-area-inset-bottom);
  padding-left: env(safe-area-inset-left);
}

/* ✅ Fixed bottom bar (e.g., cookie banner, bottom nav) */
.bottom-bar {
  position: fixed;
  bottom: 0;
  padding-bottom: env(safe-area-inset-bottom);
}

/* ✅ Use max() for minimum padding + safe area */
.container {
  padding-left: max(16px, env(safe-area-inset-left));
  padding-right: max(16px, env(safe-area-inset-right));
}
```

### Common Mistakes

```css
/* ❌ Hard-coded padding — clips on notch devices */
.header { padding-top: 20px; }

/* ❌ viewport-fit not set — safe area vars return 0 */
/* Missing: viewport-fit=cover in <meta> */

/* ❌ Interactive element behind home indicator */
.floating-button { position: fixed; bottom: 0; }
```

### Detection

- Manual: test on an iPhone with notch/Dynamic Island in both orientations
- axe-core: does **not** detect this
- Visual inspection: check landscape orientation especially (notch moves to side)

---

## 3. Safari ARIA Compatibility Quirks

**SC:** 4.1.2 (Name, Role, Value)
**Impact:** High — code that passes on Chrome may fail on Safari

### Known Differences

| Pattern | Chrome/Firefox | Safari (WebKit) | Workaround |
|---|---|---|---|
| `<dialog>` with `showModal()` | Fully supported | Supported from Safari 15.4+; older versions ignore `aria-modal` | Polyfill or manual trap + `aria-modal` for older targets |
| `role="status"` live region | Announced on content change | May not announce on initial render; sometimes ignores dynamic updates | Use `role="status" aria-live="polite"` together; inject content after small delay (`setTimeout(…, 100)`) |
| `aria-errormessage` | Supported | **Not supported** until Safari 17+ | Always use `aria-describedby` as fallback alongside `aria-errormessage` |
| `<details>` + `<summary>` | Name from `<summary>` exposed | VoiceOver announces as "summary, disclosure triangle" — role inconsistent | Add `aria-expanded` manually if using as accordion |
| `aria-description` | **Not a real ARIA attribute** | Silently ignored | Use `aria-describedby` pointing to visible text (see `anti-patterns/aria-misuse.md` AP-A6) |
| `display: contents` | Preserves semantics | **Strips element from a11y tree** (WebKit bug, fixed in Safari 16+) | Avoid `display: contents` on semantic elements; use flexbox/grid instead |
| `<input type="search">` | Announced as "search" | VoiceOver may announce as "text field" | Add `role="searchbox"` explicitly |
| `role="combobox"` pattern | `aria-activedescendant` + listbox | VoiceOver requires `aria-owns` pointing to the listbox, even when it's a DOM descendant | Always add `aria-owns` on combobox |
| Empty `aria-label=""` | Ignored; falls through to text content | May blank out the accessible name entirely | Never set empty `aria-label`; remove it if not needed |

### Safari Testing Priority

Test these patterns on Safari + VoiceOver **before** claiming WCAG conformance:
1. `role="alert"` and `role="status"` live regions
2. Modal dialogs (`<dialog>` or `role="dialog"`)
3. Combobox / autocomplete widgets
4. Accordion / disclosure widgets
5. Form error announcements

---

## 4. Smart Invert and Classic Invert (iOS Color Modes)

**SC:** 1.4.3 (Contrast), 1.4.11 (Non-text Contrast)
**Impact:** Medium — affects users who rely on inverted colors

iOS provides two inversion modes:
- **Smart Invert** (Settings → Accessibility → Display → Smart Invert):
  inverts all colors *except* images, media, and apps that declare dark appearance
- **Classic Invert**: inverts everything including images

### The Rules

1. **Support `prefers-color-scheme: dark`** — Smart Invert respects dark mode:

```css
/* ✅ Dark mode support — Smart Invert will use this and skip inversion */
@media (prefers-color-scheme: dark) {
  :root {
    --color-bg: #1a1a2e;
    --color-text: #e0e0e0;
    --color-primary: #64b5f6;
  }
}
```

2. **Protect images from Classic Invert** when using custom dark mode:

```css
/* ✅ Images already correct in dark mode — prevent double-invert */
@media (inverted-colors: inverted) {
  img, video, picture, svg:not([role="img"]) {
    filter: invert(1); /* re-inverts to restore original */
  }
}
```

3. **Never rely on color alone** (SC 1.4.1) — inversion changes all colors.
   Always pair color with text, icons, or patterns.

4. **Test contrast after inversion** — inverted colors may fail 4.5:1 contrast.
   Use the formula: if original passes, inversion of both fg and bg also passes
   (same ratio), but verify borders, shadows, and decorative elements.

### Detection

- Manual: enable Smart Invert → navigate site → check for visual anomalies
- axe-core: does **not** test inverted modes
- Check: no invisible elements, no unreadable text, images display correctly

---

## 5. WebKit CSS Properties with Accessibility Impact

**SC:** Various (2.4.7, 2.5.2, 1.4.4, 1.4.10)
**Impact:** Medium — affects interaction patterns

### `-webkit-tap-highlight-color`

Controls the blue flash overlay when tapping interactive elements.

```css
/* ❌ Removes tap feedback entirely — user gets no visual confirmation */
* { -webkit-tap-highlight-color: transparent; }

/* ✅ Remove default and replace with :active + :focus-visible */
button, a, [role="button"] {
  -webkit-tap-highlight-color: transparent;
}
button:active, a:active, [role="button"]:active {
  background-color: var(--color-active);
}
button:focus-visible, a:focus-visible, [role="button"]:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}
```

### `-webkit-touch-callout`

Controls the long-press context menu (copy, look up, share).

```css
/* ❌ Disables long-press callout — removes browser functionality */
* { -webkit-touch-callout: none; }

/* ✅ Only disable on specific elements where it interferes (e.g., canvas game) */
.game-canvas { -webkit-touch-callout: none; }
/* Keep default for text, images, links — users need copy/paste */
```

### `touch-action`

Controls browser handling of touch gestures. Critical for SC 2.5.1 and 2.5.2.

```css
/* ✅ Removes 300ms tap delay without blocking zoom */
a, button, [role="button"] {
  touch-action: manipulation;
}

/* ❌ Blocks ALL touch actions — prevents zoom, scroll, everything */
.container { touch-action: none; }

/* ✅ For custom gesture areas — allow vertical scroll, disable horizontal */
.carousel { touch-action: pan-y; }
```

### `-webkit-overflow-scrolling` (deprecated)

```css
/* ⚠️ Legacy — no longer needed in iOS 13+ */
/* iOS 13+ uses momentum scrolling by default */
.scroller { -webkit-overflow-scrolling: touch; } /* remove this */

/* ✅ Modern equivalent — standard CSS */
.scroller { overflow-y: auto; }
```

---

## 6. `position: fixed` and iOS Keyboard

**SC:** 2.1.1 (Keyboard), 2.4.3 (Focus Order)
**Impact:** Medium — affects forms with fixed headers/footers

When the virtual keyboard opens on iOS Safari, `position: fixed` elements
**do not reposition** relative to the visual viewport. This causes:
- Fixed headers covering the active input field
- Fixed bottom bars overlapping the keyboard
- Focus scrolling behind fixed elements (violates SC 2.4.11★ Focus Not Obscured)

### The Rules

```css
/* ❌ Fixed bottom bar covers inputs when keyboard is open */
.bottom-toolbar {
  position: fixed;
  bottom: 0;
}

/* ✅ Option 1: Use sticky instead of fixed */
.bottom-toolbar {
  position: sticky;
  bottom: 0;
}

/* ✅ Option 2: Hide on keyboard open (detect via visualViewport API) */
```

```javascript
// ✅ Detect keyboard open via Visual Viewport API
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', () => {
    const keyboardOpen = window.visualViewport.height < window.innerHeight * 0.75;
    document.body.classList.toggle('keyboard-open', keyboardOpen);
  });
}
```

```css
/* ✅ Hide/adjust fixed elements when keyboard is open */
.keyboard-open .bottom-toolbar {
  display: none; /* or transform: translateY(100%) */
}

/* ✅ Ensure active input is not obscured */
.keyboard-open main {
  padding-bottom: 0; /* remove extra padding that fixed bar needed */
}
```

### Detection

- Manual: tap into an input at the bottom of the page → verify input is visible
  and not covered by fixed header/footer
- axe-core: does **not** detect this

---

## 7. Dynamic Type and System Font Scaling

**SC:** 1.4.4 (Resize Text), 1.4.10 (Reflow)
**Impact:** Medium — affects users with low vision who set large system fonts

iOS users can set system-wide font size (Settings → Display & Brightness → Text Size)
and enable **Larger Accessibility Sizes**. Safari respects these settings when
the page uses relative units properly.

### The Rules

```css
/* ✅ Use rem/em for text — scales with system font size */
body { font-size: 1rem; }
h1 { font-size: 2rem; }
p { font-size: 1rem; }

/* ❌ Fixed pixel sizes — ignores system font preference */
body { font-size: 16px; }
h1 { font-size: 32px; }

/* ✅ Use the system font stack for native feel + Dynamic Type support */
body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

/* ✅ Container queries for component-level reflow */
.card {
  container-type: inline-size;
}
@container (max-width: 200px) {
  .card-content { flex-direction: column; }
}

/* ✅ Prevent text clipping at large sizes */
.text-content {
  overflow-wrap: break-word;
  hyphens: auto;
}
```

### Test Steps

1. Settings → Display & Brightness → Text Size → drag to maximum
2. Settings → Accessibility → Display & Text Size → Larger Accessibility Sizes → ON
3. Open page in Safari — verify:
   - [ ] Text scales up proportionally
   - [ ] No text is clipped or overlaps
   - [ ] Layout reflows (single column if needed)
   - [ ] Buttons and targets remain usable (≥24×24px)

### Detection

- Manual only (neither axe-core nor Lighthouse catches this)
- Test on real iOS device with system font scaled to maximum

---

## 8. VoiceOver Advanced Features

**SC:** 4.1.2 (Name, Role, Value), 2.1.1 (Keyboard)
**Impact:** Low-Medium — enhances experience for power VoiceOver users

### Custom Rotor Actions

VoiceOver's rotor lets users navigate by type (headings, links, form controls).
Web content automatically populates these categories. To control what appears:

```html
<!-- ✅ Headings appear in rotor automatically -->
<h2>Section Title</h2>

<!-- ✅ Landmarks appear in rotor automatically -->
<nav aria-label="Main navigation">...</nav>

<!-- ✅ Links and buttons appear in "Links" / "Buttons" rotor categories -->
<a href="/about">About</a>
<button>Submit</button>

<!-- ✅ ARIA landmarks supplement native landmarks -->
<div role="search" aria-label="Site search">
  <input type="search" aria-label="Search" />
</div>
```

There is no web API to **add** custom rotor items (this is a native-only feature
via `UIAccessibilityCustomAction`). However, you can optimize what appears:

- Use semantic HTML — VoiceOver auto-categorizes `<h1>`-`<h6>`, `<a>`, `<button>`,
  `<input>`, `<table>`, `<img>`, landmarks
- Add `aria-label` to landmarks so they're distinguishable in rotor
- Use `role="article"` for feed-like content (VoiceOver shows in "Articles" rotor)

### Container Navigation

VoiceOver groups certain elements. To control grouping:

```html
<!-- ✅ Group related content — VoiceOver announces as unit, user swipes into it -->
<div role="group" aria-label="Product card: Blue Widget">
  <img src="..." alt="Blue Widget" />
  <p>$29.99</p>
  <button>Add to cart</button>
</div>

<!-- ✅ Application role for highly custom widgets (use sparingly!) -->
<!-- Warning: this disables VoiceOver's browse mode gestures inside the element -->
<div role="application" aria-label="Spreadsheet editor">
  <!-- custom keyboard handling required inside -->
</div>
```

**Warning:** `role="application"` disables VoiceOver's standard swipe navigation
inside the element. Only use for complex widgets (spreadsheets, code editors, games)
where you've implemented complete keyboard handling.

---

## 9. Other iOS Input Modes

**SC:** 2.1.1 (Keyboard), 3.3.2 (Labels or Instructions)
**Impact:** Low — but improves experience for AT users

### Switch Control

Users navigate by pressing a single switch (hardware button, head movement, or
screen tap). Elements must be reachable in sequential order.

- Ensure logical tab order (SC 2.4.3)
- Ensure all interactive elements are focusable
- Avoid very small targets (Switch Control highlights bounds — larger is easier)
- Avoid rapid auto-advance (carousels, auto-timers conflict with scan speed)

### Voice Control (iOS 13+)

Users speak commands: "Tap Submit", "Show numbers" (overlays numbers on tappable elements).

- **Every** interactive element must have a visible accessible name —
  Voice Control overlays numbers, but voice commands use the accessible name
- `aria-label` that differs from visible text breaks Voice Control (SC 2.5.3 Label in Name)
- Ensure `aria-label` **starts with** the visible text content

```html
<!-- ❌ Voice Control: user says "Tap Submit" but aria-label doesn't match -->
<button aria-label="Send form data">Submit</button>

<!-- ✅ Label starts with visible text -->
<button aria-label="Submit registration form">Submit</button>

<!-- ✅ Best: no aria-label needed when visible text is sufficient -->
<button>Submit</button>
```

### Guided Access (Kiosk mode)

Restricts device to a single app. Relevant for kiosk/point-of-sale web apps:
- Ensure app is fully functional without Home button access
- Avoid relying on Safari address bar (hidden in Guided Access)
- Provide in-app navigation for all flows

---

## 10. iOS Safari Date/Time and Select Inputs

**SC:** 4.1.2 (Name, Role, Value), 3.3.2 (Labels or Instructions)
**Impact:** Low — platform-specific UX patterns

### Date Inputs

iOS Safari renders `<input type="date">` as a native picker wheel.

```html
<!-- ✅ Use native date input — accessible out of the box on iOS -->
<label for="dob">Date of birth</label>
<input type="date" id="dob" name="dob" autocomplete="bday" />

<!-- ❌ Custom date picker may break VoiceOver navigation -->
<!-- If you must use a custom picker: ensure full keyboard + VoiceOver support -->
```

**Known issue:** `<input type="date">` shows placeholder text differently across
browsers. Use a visible `<label>` — do not rely on placeholder for format hints.

### Select Elements

iOS Safari renders `<select>` as a native spinner overlay.

```html
<!-- ✅ Native select — VoiceOver fully supports the iOS spinner -->
<label for="country">Country</label>
<select id="country" name="country" autocomplete="country">
  <option value="">Choose a country</option>
  <option value="IT">Italy</option>
</select>

<!-- ⚠️ Custom select (listbox) — must replicate full ARIA pattern -->
<!-- See skills/wcag-robust/GL-4.1-compatible.md for combobox / listbox patterns -->
```

**Rule:** Prefer native `<select>` on mobile unless the design absolutely requires
custom styling. Native selects integrate with VoiceOver and the iOS picker for free.

---

## Quick Reference Checklist

Use this when reviewing CSS/HTML for iOS Safari compatibility:

- [ ] All `<input>`, `<select>`, `<textarea>` have `font-size` ≥ 16px (or 1rem)
- [ ] `<meta viewport>` has `viewport-fit=cover` if using safe-area insets
- [ ] `env(safe-area-inset-*)` used on fixed/sticky elements near screen edges
- [ ] No empty `aria-label=""` (Safari may blank accessible name)
- [ ] `aria-describedby` used as fallback alongside `aria-errormessage`
- [ ] `role="status"` paired with `aria-live="polite"` for live regions
- [ ] `touch-action: manipulation` on buttons/links (removes 300ms delay)
- [ ] `-webkit-tap-highlight-color: transparent` paired with `:active`/`:focus-visible`
- [ ] `prefers-color-scheme: dark` media query provides dark mode
- [ ] `prefers-reduced-motion: reduce` media query disables animations
- [ ] `inverted-colors: inverted` media query protects images if needed
- [ ] Text uses `rem`/`em` units (respects Dynamic Type)
- [ ] Fixed elements handle virtual keyboard (Visual Viewport API)
- [ ] Native `<select>` and `<input type="date">` preferred over custom widgets
- [ ] `aria-label` starts with visible text (SC 2.5.3 — Voice Control compat)
- [ ] Tested on real iOS device with VoiceOver + Safari
