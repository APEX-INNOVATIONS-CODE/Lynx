---
name: gl-1-4-distinguishable
applyTo: "**/*.css, **/*.scss, **/*.tsx, **/*.jsx, **/*.html, **/*tooltip*, **/*dropdown*, **/*popover*"
description: "WCAG 2.2 Guideline 1.4 — Distinguishable. USE THIS SKILL whenever you work with: CSS colors, background/foreground contrast, text sizing, text spacing, content on hover/focus (tooltips, popovers, dropdowns), reflow at 320px, non-text contrast (borders, icons, focus rings), or audio control. If you're setting any color value, font-size, line-height, or building a tooltip/popover — this skill applies. Also use when checking iOS input zoom (font-size <16px) and viewport meta."
globs:
  - "**/*.css"
  - "**/*.scss"
  - "**/*.tsx"
  - "**/*.jsx"
  - "**/*.html"
  - "**/*tooltip*"
  - "**/*dropdown*"
  - "**/*popover*"
tags:
  - accessibility
  - wcag22
  - gl-1-4
---

# Guideline 1.4 — Distinguishable

**Principle:** 1 — Perceivable
**Source:** https://www.w3.org/TR/WCAG22/#distinguishable
**SC in this guideline:** 13 (2 A, 7 AA, 4 AAA)
**axe-core coverage:** 3 automated, 2 partial, 8 manual-only

---

## Quick Reference — Level A + AA Criteria

| SC | Name | Level | Test Type | axe-core |
|---|---|---|---|---|
| 1.4.1 | Use of Color | A | Partial | `link-in-text-block` |
| 1.4.2 | Audio Control | A | Manual | — |
| 1.4.3 | Contrast (Minimum) | AA | Automated | `color-contrast` |
| 1.4.4 | Resize Text | AA | Partial | `meta-viewport` |
| 1.4.5 | Images of Text | AA | Manual | — |
| 1.4.10 | Reflow | AA | Manual | — |
| 1.4.11 | Non-text Contrast | AA | Manual | — |
| 1.4.12 | Text Spacing | AA | Automated | `avoid-inline-spacing` |
| 1.4.13 | Content on Hover or Focus | AA | Manual | — |

---

## SC 1.4.1 — Use of Color

**Level:** A
**Applies to:** links, error indicators, status indicators, charts, form validation
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html

### Requirement

Color must not be the only visual means of conveying information, indicating an action, prompting a response, or distinguishing a visual element. Provide an additional visual cue (underline, icon, pattern, text label).

### Do This ✅

1. Links in text blocks: underline or add an icon + sufficient contrast ratio (3:1) with surrounding text
2. Error fields: add an error icon and text message, not just red border
3. Required fields: use asterisk (*) with text, not just color
4. Charts: use patterns or labels in addition to colors

```css
/* Links: underline by default, or use 3:1 contrast + non-color hover cue */
a { text-decoration: underline; }
a:hover, a:focus { text-decoration-thickness: 3px; }
```

```jsx
{/* Error: icon + text, not just red */}
<div className="error-field">
  <label htmlFor="email">Email</label>
  <input id="email" aria-invalid="true" aria-describedby="email-error" />
  <span id="email-error" className="error-message">
    <svg aria-hidden="true"><use href="#icon-error" /></svg>
    Please enter a valid email address
  </span>
</div>
```

### Don't Do This ❌ (Anti-Patterns)

```css
/* ❌ Links distinguished only by color — no underline */
a { text-decoration: none; color: blue; }
```

```jsx
{/* ❌ Error indicated only by red border */}
<input style={{ borderColor: hasError ? 'red' : 'gray' }} />
```

**Why AI makes this mistake:** Modern design systems often remove underlines from links for aesthetic reasons. AI replicates this pattern without understanding the accessibility implication.

### axe-core Automation

- **Rule ID:** `link-in-text-block`
- **What it catches:** Links in text blocks that are not underlined and lack sufficient contrast with surrounding text
- **What it misses:** Non-link uses of color-only (charts, form errors, status indicators)

### Manual Test Steps

1. View page in grayscale (browser dev tools → rendering → emulate vision deficiency → achromatopsia)
2. Verify all information is still distinguishable without color
3. **Pass criterion:** All color-conveyed information has a non-color alternative
4. **Fail criterion:** Any information is lost when color is removed

### Dependencies

- Cross-ref: SC 1.4.3 (contrast ratio for the color itself)
- Cross-ref: SC 3.3.1 (error identification requires text, not just color)

---

## SC 1.4.2 — Audio Control

**Level:** A
**Applies to:** pages with auto-playing audio lasting more than 3 seconds
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html

### Requirement

If any audio plays automatically for more than 3 seconds, provide a mechanism to pause/stop the audio or control the volume independently of system volume.

### Do This ✅

```html
<video autoplay muted>
  <!-- muted autoplay is acceptable — user must opt in to audio -->
  <source src="/promo.mp4" type="video/mp4" />
</video>
```

### Don't Do This ❌ (Anti-Patterns)

```html
<!-- ❌ Auto-playing audio with no controls -->
<audio autoplay src="/background-music.mp3"></audio>
```

### axe-core Automation

- **No axe-core coverage.**

### Manual Test Steps

1. Load the page and check for auto-playing audio
2. If audio plays, verify a pause/stop/volume control is available within the first 3 seconds
3. **Pass criterion:** No auto-playing audio, or controls available immediately
4. **Fail criterion:** Audio auto-plays >3s with no user controls

---

## SC 1.4.3 — Contrast (Minimum)

**Level:** AA
**Applies to:** all text and images of text
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html

### Requirement

Text and images of text must have a contrast ratio of at least 4.5:1. Large text (≥18pt regular or ≥14pt bold) requires at least 3:1. Exceptions: logos, incidental text, disabled controls.

### Do This ✅

1. Use CSS custom properties for colors to centralize contrast management
2. Test all text against its background, including text over images/gradients
3. For text over images, add a semi-transparent overlay

```css
:root {
  --text-primary: #1a1a1a;    /* on white: ratio 16.9:1 ✓ */
  --text-secondary: #595959;  /* on white: ratio 7.0:1 ✓ */
  --text-on-dark: #ffffff;    /* on #1a1a1a: ratio 16.9:1 ✓ */
}

/* Text over image: add overlay */
.hero {
  position: relative;
  background-image: url('/hero.jpg');
}
.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.6); /* ensures dark enough for white text */
}
```

### Don't Do This ❌ (Anti-Patterns)

```css
/* ❌ Light gray on white — ratio ~2.3:1 */
.placeholder { color: #aaa; }

/* ❌ Assumes background is always white */
.text { color: #767676; } /* 4.54:1 on #fff, but what about dark mode? */
```

**Why AI makes this mistake:** AI generates color values from training data without computing contrast ratios. Placeholder text colors are almost always too light.

### axe-core Automation

- **Rule ID:** `color-contrast`
- **What it catches:** Text elements whose foreground/background contrast ratio is below 4.5:1 (or 3:1 for large text)
- **What it misses:** Text over background images, text with gradients, dynamically styled text, pseudo-element text, disabled state text

### Manual Test Steps

1. Use a contrast checker tool (e.g., axe DevTools, WAVE, or browser dev tools)
2. Check all text including hover states, focus states, error states, placeholder text
3. **Pass criterion:** All text meets 4.5:1 (normal) or 3:1 (large)
4. **Fail criterion:** Any text below required ratio

### Dependencies

- Cross-ref: SC 1.4.6 (AAA enhanced contrast: 7:1)
- Cross-ref: SC 1.4.11 (non-text contrast for UI components)

---

## SC 1.4.4 — Resize Text

**Level:** AA
**Applies to:** all text content
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html

### Requirement

Text can be resized up to 200% without loss of content or functionality, without requiring assistive technology.

### Do This ✅

1. Use relative units (`rem`, `em`, `%`) for font sizes
2. Do not use `user-scalable=no` or `maximum-scale=1` in viewport meta
3. Use flexible layouts that reflow at larger text sizes

```html
<!-- ✅ Allows zoom -->
<meta name="viewport" content="width=device-width, initial-scale=1" />
```

```css
/* ✅ Relative units */
body { font-size: 1rem; }
h1 { font-size: 2rem; }
```

### Don't Do This ❌ (Anti-Patterns)

```html
<!-- ❌ Blocks zoom -->
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
```

```css
/* ❌ Fixed pixel sizes */
body { font-size: 14px; }
.container { height: 600px; overflow: hidden; } /* clips content at zoom */
```

### axe-core Automation

- **Rule ID:** `meta-viewport`
- **What it catches:** `user-scalable=no` and `maximum-scale` < 2 in viewport meta
- **What it misses:** Fixed CSS units, overflow hidden that clips at zoom, JavaScript zoom prevention

### Manual Test Steps

1. Zoom to 200% using browser zoom (Ctrl/Cmd + +)
2. Verify all text is readable, no text is clipped or overlapping, all functionality works
3. **Pass criterion:** Content is usable at 200% zoom

### iOS-Specific

- All `<input>`, `<select>`, `<textarea>` must have `font-size` ≥ 16px (prevents iOS auto-zoom on focus)
- Use `rem`/`em` units so text respects iOS Dynamic Type (Settings → Text Size)
- Test with iOS Larger Accessibility Sizes enabled
- See `references/ios-safari-patterns.md` § 1, § 7 for details
4. **Fail criterion:** Text is clipped, overlapping, or functionality breaks at 200%

---

## SC 1.4.5 — Images of Text

**Level:** AA
**Applies to:** visual presentation of text
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/images-of-text.html

### Requirement

Use real text rather than images of text, except for logos/branding or when the visual presentation is essential.

### Do This ✅

Use CSS for styled text instead of rasterized/SVG text images.

### Don't Do This ❌ (Anti-Patterns)

```html
<!-- ❌ Image used instead of styled text -->
<img src="/sale-banner.png" alt="50% off sale" />
<!-- ✅ Use real text with CSS styling -->
<p class="sale-banner">50% off sale</p>
```

### axe-core Automation

- **No axe-core coverage.** Requires visual inspection.

### Manual Test Steps

1. Identify text rendered as images (check `<img>` elements containing text)
2. Verify each has a valid reason (logo/branding) or should be replaced with real text
3. **Pass criterion:** No images of text except logos
4. **Fail criterion:** Text is rendered as an image when it could be real text

---

## SC 1.4.10 — Reflow

**Level:** AA
**Applies to:** all page content
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/reflow.html

### Requirement

Content must reflow to a single column at 320 CSS pixels wide (equivalent to 400% zoom on 1280px viewport) without requiring horizontal scrolling. Exception: content that requires 2D layout (tables, maps, diagrams).

### Do This ✅

```css
/* Use responsive layouts */
.container {
  max-width: 100%;
  padding-inline: 1rem;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
}
```

### Don't Do This ❌ (Anti-Patterns)

```css
/* ❌ Fixed width that forces horizontal scroll */
.content { width: 1200px; }
.sidebar-layout { display: flex; flex-wrap: nowrap; }
```

### axe-core Automation

- **No axe-core coverage.** Viewport testing required.

### Manual Test Steps

1. Set browser width to 320px (or zoom to 400%)
2. Verify content reflows to single column with no horizontal scrollbar
3. Verify no content is clipped or hidden
4. **Pass criterion:** All content accessible without horizontal scrolling at 320px
5. **Fail criterion:** Horizontal scrollbar appears or content is lost

---

## SC 1.4.11 — Non-text Contrast

**Level:** AA
**Applies to:** UI components (borders, icons, focus indicators) and graphical objects
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html

### Requirement

UI component boundaries and states, and meaningful graphical objects, must have a contrast ratio of at least 3:1 against adjacent colors.

### Do This ✅

```css
/* Input border: 3:1 against background */
input {
  border: 1px solid #767676; /* 4.54:1 on white ✓ */
}
/* Focus indicator: 3:1 */
input:focus {
  outline: 2px solid #0056b3; /* 5.57:1 on white ✓ */
}
/* Icon on button */
.icon-button svg {
  fill: #595959; /* 7.0:1 on white ✓ */
}
```

### Don't Do This ❌ (Anti-Patterns)

```css
/* ❌ Light border barely visible */
input { border: 1px solid #e0e0e0; } /* 1.4:1 on white — fails */

/* ❌ Custom checkbox with low-contrast checkmark */
.checkbox-custom::after { color: #ccc; }
```

### axe-core Automation

- **No axe-core coverage for most cases.** `color-contrast` rule only checks text, not UI components.

### Manual Test Steps

1. Identify all UI component boundaries (input borders, button borders, custom controls)
2. Check contrast of each boundary against its adjacent color
3. Check state indicators (checked, selected, focus) for 3:1 contrast
4. **Pass criterion:** All UI boundaries and meaningful icons meet 3:1
5. **Fail criterion:** Any UI component boundary or icon below 3:1

### Dependencies

- Cross-ref: SC 1.4.3 (text contrast is separate from non-text contrast)

---

## SC 1.4.12 — Text Spacing

**Level:** AA
**Applies to:** all text content styled with CSS
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html

### Requirement

No loss of content or functionality when users override text spacing to: line height 1.5×, paragraph spacing 2×, letter spacing 0.12em, word spacing 0.16em.

### Do This ✅

1. Do not use fixed heights on text containers
2. Use `min-height` or no height constraint
3. Avoid `overflow: hidden` on text containers

```css
/* ✅ Flexible container */
.card-body {
  padding: 1rem;
  /* no fixed height — content grows with text spacing */
}

/* ❌ Fixed height clips overflowing text */
.card-body {
  height: 200px;
  overflow: hidden;
}
```

### axe-core Automation

- **Rule ID:** `avoid-inline-spacing`
- **What it catches:** Inline styles that override text spacing (`!important` or inline `style` attributes setting spacing)
- **What it misses:** CSS classes with fixed heights that clip text when spacing is modified

### Manual Test Steps

1. Apply text spacing overrides (bookmarklet or browser extension):
   - `line-height: 1.5 !important`
   - `letter-spacing: 0.12em !important`
   - `word-spacing: 0.16em !important`
   - paragraph `margin-bottom: 2em !important`
2. Verify no text is clipped, overlapping, or hidden
3. **Pass criterion:** All content remains visible and functional with overridden spacing
4. **Fail criterion:** Text overflows, overlaps, or is cut off

---

## SC 1.4.13 — Content on Hover or Focus

**Level:** AA
**Applies to:** tooltips, popovers, dropdown menus, any content triggered by hover/focus
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html

### Requirement

Content that appears on hover or focus must be: (1) **Dismissible** — user can dismiss without moving pointer/focus (e.g., Escape key), (2) **Hoverable** — user can move pointer over the new content without it disappearing, (3) **Persistent** — content remains visible until user dismisses, moves pointer/focus away, or info is no longer valid.

### Do This ✅

```jsx
function Tooltip({ text, children }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') setVisible(false);
    };
    if (visible) document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [visible]);

  return (
    <span
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {children}
      {visible && (
        <span role="tooltip" className="tooltip-content">
          {text}
        </span>
      )}
    </span>
  );
}
```

```css
/* Tooltip must be hoverable */
.tooltip-content {
  position: absolute;
  z-index: 10;
  /* user can move pointer onto tooltip without it disappearing */
}
```

### Don't Do This ❌ (Anti-Patterns)

```css
/* ❌ Tooltip disappears when pointer moves to it */
.trigger:hover + .tooltip { display: block; }
/* Tooltip is sibling, not child — gap between trigger and tooltip causes dismiss */

/* ❌ title attribute — not hoverable, not dismissible, not persistent */
```

```html
<!-- ❌ title attribute is not accessible -->
<button title="Save your progress">💾</button>
<!-- ✅ Use aria-label or visible tooltip -->
<button aria-label="Save your progress">💾</button>
```

### axe-core Automation

- **No axe-core coverage.** Requires interactive testing of hover/focus behaviors.

### Manual Test Steps

1. Hover over elements that trigger new content — verify content appears
2. Move pointer to the new content — verify it stays visible (hoverable)
3. Press Escape — verify content dismisses (dismissible)
4. Move focus away — verify content disappears (persistent until dismissed)
5. **Pass criterion:** All three conditions (dismissible, hoverable, persistent) met
6. **Fail criterion:** Content disappears when hovering it, or no Escape dismiss

### Dependencies

- Cross-ref: SC 2.1.1 (hover content must also be triggerable by focus)
- Cross-ref: SC 4.1.2 (tooltip needs accessible name/role)

---

## Level AAA Criteria (Optional)

> **AAA Notice:** The following criteria are Level AAA and are NOT required for
> legal conformance (EAA, ADA, EN 301 549). Apply them only when the user
> explicitly requests AAA conformance.

### SC 1.4.6 — Contrast (Enhanced) (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html
**axe-core:** `color-contrast-enhanced`
Text must have 7:1 contrast ratio (4.5:1 for large text). Same test as 1.4.3 with stricter thresholds.

### SC 1.4.7 — Low or No Background Audio (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/low-or-no-background-audio.html
For speech audio: background sounds are at least 20dB lower than foreground speech, or there is a mechanism to turn off background sounds.

### SC 1.4.8 — Visual Presentation (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html
For blocks of text: foreground/background colors selectable by user, line width ≤80 characters, text not justified, line spacing ≥1.5, paragraph spacing ≥1.5× line spacing, text resizable to 200% without horizontal scroll.

### SC 1.4.9 — Images of Text (No Exception) (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/images-of-text-no-exception.html
Images of text are only used for pure decoration. No exceptions for customizable images of text.
