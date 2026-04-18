---
name: gl-2-5-input-modalities
applyTo: "**/*gesture*, **/*touch*, **/*swipe*, **/*drag*, **/*drop*, **/*sortable*, **/*slider*, **/*.css, **/*.tsx, **/*.jsx"
description: "WCAG 2.2 Guideline 2.5 — Input Modalities. USE THIS SKILL whenever you implement: touch gestures, swipe interactions, drag-and-drop, sortable lists, sliders, pinch-to-zoom, shake/tilt features, or any pointer/gesture-based interaction. Includes ★ SC 2.5.7 Dragging and ★ SC 2.5.8 Target Size (new in WCAG 2.2). Also covers mobile touch targets (≥24px), iOS/Android screen reader gestures, and pointer cancellation. If users touch, drag, swipe, or gesture — this skill applies."
globs:
  - "**/*gesture*"
  - "**/*touch*"
  - "**/*drag*"
  - "**/*drop*"
  - "**/*sortable*"
  - "**/*slider*"
  - "**/*.css"
  - "**/*.tsx"
  - "**/*.jsx"
tags:
  - accessibility
  - wcag22
  - gl-2-5
---

# Guideline 2.5 — Input Modalities

**Principle:** 2 — Operable
**Source:** https://www.w3.org/TR/WCAG22/#input-modalities
**SC in this guideline:** 8 (4 A, 2 AA, 2 AAA)
**axe-core coverage:** 1 automated, 1 partial, 6 manual-only

---

## Quick Reference — Level A + AA Criteria

| SC | Name | Level | Test Type | axe-core |
|---|---|---|---|---|
| 2.5.1 | Pointer Gestures | A | Manual | — |
| 2.5.2 | Pointer Cancellation | A | Manual | — |
| 2.5.3 | Label in Name | A | Automated | `label-content-name-mismatch` |
| 2.5.4 | Motion Actuation | A | Manual | — |
| 2.5.7 | Dragging Movements | AA | Manual | — |
| 2.5.8 | Target Size (Minimum) | AA | Partial | `target-size` |

---

## SC 2.5.1 — Pointer Gestures

**Level:** A
**Applies to:** multi-point gestures (pinch-zoom, two-finger swipe) and path-based gestures (swiping, dragging paths)
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html

### Requirement

Any functionality that uses multipoint or path-based gestures must also be operable with a single-pointer action (e.g., single click/tap) without path dependency. Exception: when the gesture is essential (e.g., drawing signature).

### Do This ✅

1. For map pinch-zoom: provide +/- buttons
2. For swipe-to-delete: provide a delete button
3. For carousel swipe: provide previous/next buttons

```jsx
{/* ✅ Carousel with button alternatives to swipe */}
<div role="region" aria-label="Image carousel">
  <button onClick={prevSlide} aria-label="Previous slide">←</button>
  <div className="slides" onTouchStart={handleSwipeStart} onTouchEnd={handleSwipeEnd}>
    {/* slides */}
  </div>
  <button onClick={nextSlide} aria-label="Next slide">→</button>
</div>
```

### Don't Do This ❌ (Anti-Patterns)

```jsx
{/* ❌ Swipe-only — no button alternative */}
<div onTouchStart={handleSwipe}>Swipe to see more</div>
```

### axe-core Automation

- **No axe-core coverage.** Gesture alternatives require manual testing.

### Manual Test Steps

1. Identify all multi-point/path gestures (swipe, pinch, drag path)
2. Verify each has a single-pointer alternative (button, click/tap)
3. **Pass criterion:** All gestures have single-pointer alternatives
4. **Fail criterion:** Any gesture lacks a simple pointer alternative

---

## SC 2.5.2 — Pointer Cancellation

**Level:** A
**Applies to:** all pointer-activated functionality
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation.html

### Requirement

For single-pointer operated functionality: the action fires on the up-event (mouseup/touchend/keyup), or the action can be aborted/undone after completion. Do not trigger actions on the down-event (mousedown/touchstart).

### Do This ✅

1. Use `onClick` (fires on mouse-up by default) instead of `onMouseDown`
2. For drag operations: allow cancellation by moving pointer outside the target area

```jsx
{/* ✅ onClick fires on up-event */}
<button onClick={handleDelete}>Delete</button>

{/* ✅ Custom drag with cancellation */}
<div
  onPointerDown={startDrag}
  onPointerUp={(e) => {
    if (isOverTarget(e)) completeDrag();
    else cancelDrag(); // user dragged away — cancel
  }}
>
```

### Don't Do This ❌ (Anti-Patterns)

```jsx
{/* ❌ Action fires immediately on down-event — no cancellation possible */}
<button onMouseDown={handleDelete}>Delete</button>
```

### axe-core Automation

- **No axe-core coverage.** Requires code review of event handler types.

### Manual Test Steps

1. Press mouse button down on interactive elements — verify no action fires
2. Press down, drag away, release — verify action is cancelled
3. **Pass criterion:** Actions fire on up-event or are cancellable
4. **Fail criterion:** Action fires on down-event with no abort mechanism

---

## SC 2.5.3 — Label in Name

**Level:** A
**Applies to:** all UI components with text labels (buttons, links, inputs)
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html

### Requirement

The accessible name of a UI component must contain the visible text label. This ensures voice control users can activate elements by speaking their visible label.

### Do This ✅

```html
<!-- ✅ Accessible name matches visible label -->
<button>Search</button>
<!-- Accessible name = "Search" — matches visible text -->

<!-- ✅ aria-label includes visible text -->
<button aria-label="Search products">
  Search <svg aria-hidden="true">...</svg>
</button>
<!-- Accessible name "Search products" contains visible text "Search" ✓ -->
```

### Don't Do This ❌ (Anti-Patterns)

```html
<!-- ❌ aria-label doesn't contain visible text -->
<button aria-label="Find items">Search</button>
<!-- Visible: "Search", Accessible name: "Find items" — mismatch!
     Voice user says "Click Search" but name is "Find items" -->
```

### axe-core Automation

- **Rule ID:** `label-content-name-mismatch`
- **What it catches:** Elements where accessible name doesn't start with or contain visible text
- **What it misses:** Complex cases with `aria-labelledby` concatenation

### Manual Test Steps

1. Compare visible text to accessible name (browser dev tools → Accessibility tab)
2. Verify accessible name contains the visible text
3. **Pass criterion:** All visible labels are part of the accessible name
4. **Fail criterion:** Any visible text is not in the element's accessible name

---

## SC 2.5.4 — Motion Actuation

**Level:** A
**Applies to:** device motion triggers (shake to undo, tilt to scroll)
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/motion-actuation.html

### Requirement

Functionality triggered by device motion (accelerometer, gyroscope) must also have a UI control alternative. Users must be able to disable motion actuation.

### Do This ✅

```jsx
{/* ✅ Shake to undo has button alternative */}
<button onClick={handleUndo}>Undo</button>
{/* Plus motion handler */}
useDeviceMotion({
  onShake: handleUndo,
  enabled: !prefersReducedMotion
});
```

### axe-core Automation

- **No axe-core coverage.** Requires device motion testing.

---

## SC 2.5.7 — Dragging Movements

**Level:** AA
**Applies to:** drag & drop, sortable lists, sliders, resizable panels, canvas drawing
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html
**★ New in WCAG 2.2** — high failure probability on existing code

### Requirement

Any functionality that uses dragging must have a single-pointer alternative that does not require dragging. Dragging = moving the pointer while it is engaged (mouse button down + move).

### Do This ✅

1. Sortable lists: provide move-up/move-down buttons
2. Sliders: allow click on track + text input for exact value
3. Kanban boards: provide a "Move to" dropdown
4. File upload: provide a file picker button alongside drag-drop zone

```jsx
{/* ✅ Sortable list with drag AND button alternatives */}
<ul>
  {items.map((item, i) => (
    <li key={item.id} draggable onDragStart={...} onDrop={...}>
      <span>{item.name}</span>
      <button
        onClick={() => moveItem(i, i - 1)}
        aria-label={`Move ${item.name} up`}
        disabled={i === 0}
      >
        ↑
      </button>
      <button
        onClick={() => moveItem(i, i + 1)}
        aria-label={`Move ${item.name} down`}
        disabled={i === items.length - 1}
      >
        ↓
      </button>
    </li>
  ))}
</ul>

{/* ✅ Slider with click and text input */}
<label htmlFor="brightness">Brightness: {value}%</label>
<input
  id="brightness"
  type="range"
  min="0"
  max="100"
  value={value}
  onChange={(e) => setValue(Number(e.target.value))}
/>
<input
  type="number"
  min="0"
  max="100"
  value={value}
  onChange={(e) => setValue(Number(e.target.value))}
  aria-label="Brightness exact value"
/>
```

### Don't Do This ❌ (Anti-Patterns)

```jsx
{/* ❌ Drag-only sortable list */}
<ul>
  {items.map(item => (
    <li draggable onDragStart={...} onDragOver={...} onDrop={...}>
      {item.name}
    </li>
  ))}
</ul>
{/* No keyboard or single-click alternative to reorder */}
```

**Why AI makes this mistake:** AI generates drag-and-drop implementations from library examples (react-dnd, dnd-kit) without adding the required single-pointer alternatives. The libraries handle the drag but not the alternative.

### axe-core Automation

- **No axe-core coverage.** Requires manual interaction testing.

### Manual Test Steps

1. Identify all draggable functionality
2. Attempt to achieve the same result using single clicks/taps only
3. **Pass criterion:** Every drag action has a single-pointer alternative
4. **Fail criterion:** Any operation requires dragging with no alternative

---

## SC 2.5.8 — Target Size (Minimum)

**Level:** AA
**Applies to:** all interactive targets (buttons, links, form controls, custom controls)
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
**★ New in WCAG 2.2** — high failure probability on existing code

### Requirement

Interactive targets must be at least 24×24 CSS pixels, OR have sufficient spacing such that no part of the target undersized area overlaps another target's undersized area. Exceptions: inline text links, user-agent controlled, essential size.

### Do This ✅

1. Set minimum `min-width: 24px; min-height: 24px` on all interactive elements
2. For inline links in text: no minimum size required (exception)
3. For icon buttons: ensure the clickable area is ≥24×24

```css
/* ✅ Minimum target size */
button, a:not(p a), [role="button"], input[type="checkbox"] + label {
  min-width: 24px;
  min-height: 24px;
}

/* ✅ Icon button with adequate target size */
.icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;  /* 44px is the AAA enhanced target (2.5.5) */
  min-height: 44px;
  padding: 8px;
}
```

### Don't Do This ❌ (Anti-Patterns)

```css
/* ❌ Tiny close button */
.close-btn {
  width: 16px;
  height: 16px;
  font-size: 10px;
}

/* ❌ Dense button row with no spacing */
.actions button {
  padding: 2px 4px;
  margin: 0;
}
```

### axe-core Automation

- **Rule ID:** `target-size`
- **What it catches:** Targets smaller than 24×24px
- **What it misses:** Spacing-based exceptions, inline link exceptions, dynamically sized targets

### Manual Test Steps

1. Inspect all interactive elements for size (dev tools → computed dimensions)
2. Verify each is ≥24×24px or has adequate spacing from adjacent targets
3. **Pass criterion:** All targets ≥24×24px or spacing-exempt
4. **Fail criterion:** Any target <24×24px without sufficient spacing

---

## Level AAA Criteria (Optional)

> **AAA Notice:** Apply only when explicitly requested.

### SC 2.5.5 — Target Size (Enhanced) (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html
Interactive targets must be at least 44×44 CSS pixels. Same exceptions as 2.5.8 but with stricter minimum.

### SC 2.5.6 — Concurrent Input Mechanisms (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/concurrent-input-mechanisms.html
Do not restrict input to a single modality (e.g., touch-only on a device that also has a keyboard). Users must be able to switch between input methods.

---

## Mobile Accessibility Considerations

Guideline 2.5 is the primary touchpoint for mobile accessibility. These patterns
apply alongside the SC above when building for touch devices.

### Touch Target Best Practices

```css
/* Minimum for WCAG AA (SC 2.5.8) */
.touch-target {
  min-width: 24px;
  min-height: 24px;
}

/* Recommended for comfortable mobile use */
.touch-target-comfortable {
  min-width: 44px;
  min-height: 44px;
  /* 44px matches iOS HIG and WCAG AAA (SC 2.5.5) */
}

/* Spacing between adjacent targets */
.touch-target + .touch-target {
  margin-inline-start: 8px; /* prevents accidental activation */
}
```

### Orientation (SC 1.3.4)

Do not lock content to a single orientation. Users with mounted devices cannot
rotate them.

```css
/* ❌ Forces portrait only */
@media (orientation: landscape) {
  body { display: none; }
}

/* ✅ Works in both orientations */
.layout {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
}
```

### Zoom and Scaling

Never disable user scaling (SC 1.4.4):

```html
<!-- ❌ Blocks pinch-to-zoom -->
<meta name="viewport" content="width=device-width, maximum-scale=1, user-scalable=no">

<!-- ✅ Allows zoom -->
<meta name="viewport" content="width=device-width, initial-scale=1">
```

### Screen Reader Gestures (iOS VoiceOver / Android TalkBack)

Mobile screen readers replace standard touch gestures:
- **Tap** → focus element, hear announcement
- **Double-tap** → activate focused element
- **Swipe right/left** → next/previous element
- **Two-finger swipe** → scroll

Ensure custom gesture handlers don't intercept these default AT gestures.
Test with VoiceOver (iOS) and TalkBack (Android) on real devices.
See `references/screen-reader-testing.md` for detailed mobile testing steps.

### Mobile-Specific Checklist

- [ ] Touch targets ≥24×24px (AA), ideally 44×44px
- [ ] Adequate spacing between adjacent targets (≥8px)
- [ ] No orientation lock (SC 1.3.4)
- [ ] Zoom not disabled via `user-scalable=no` (SC 1.4.4)
- [ ] Custom gestures have single-tap alternatives (SC 2.5.1)
- [ ] Drag operations have non-drag alternatives (SC 2.5.7)
- [ ] Motion-triggered features have UI alternatives (SC 2.5.4)
- [ ] Content works with both screen readers: VoiceOver + TalkBack
- [ ] No hover-only interactions (touch has no hover state)
- [ ] iOS: input font-size ≥16px (prevents auto-zoom)
- [ ] iOS: safe-area insets applied (`env(safe-area-inset-*)`)
- [ ] iOS: `touch-action: manipulation` on buttons/links (removes 300ms delay)

**iOS-specific patterns:** See `references/ios-safari-patterns.md` for Safari ARIA
quirks, Smart Invert, Dynamic Type, keyboard behavior, and more.
