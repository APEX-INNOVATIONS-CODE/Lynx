# Anti-Pattern: Keyboard Failures

~15% of web users rely on keyboard alone. Keyboard failures are among the
most severe accessibility barriers because they make entire features
**completely inaccessible** — not degraded, not inconvenient, but gone.

---

## AP-K1: Click handler without keyboard equivalent

**What happens:** Mouse users click and it works. Keyboard users tab to the
element (if they can) and nothing happens on Enter or Space.

```html
<!-- ❌ BAD — only responds to mouse -->
<div class="card" onclick="openDetail()">Product card</div>

<!-- ✅ FIX — use a real interactive element -->
<button type="button" class="card" onclick="openDetail()">Product card</button>

<!-- If the entire card must be clickable but contains links: -->
<article class="card">
  <h3><a href="/product/123">Product name</a></h3>
  <p>Description...</p>
</article>
<!-- Make the link cover the card with CSS, not a div click handler -->
```

**SC violated:** 2.1.1 Keyboard
**axe-core rule:** `nested-interactive` (partial)

---

## AP-K2: outline: none without focus-visible replacement

**What happens:** Focus indicator disappears. Keyboard users are blind — they
can't see where they are on the page. This is the #1 most common keyboard
anti-pattern.

```css
/* ❌ BAD — seen in 90%+ of CSS resets */
*:focus { outline: none; }
a:focus, button:focus { outline: 0; }

/* ✅ FIX — remove outline only for mouse, keep for keyboard */
:focus:not(:focus-visible) {
  outline: none;
}
:focus-visible {
  outline: 2px solid #005fcc;
  outline-offset: 2px;
}
```

**SC violated:** 2.4.7 Focus Visible (AA), 2.4.13 Focus Appearance (AAA)
**axe-core:** Cannot detect this — requires visual inspection.

---

## AP-K3: Modal without focus trap

**What happens:** User opens a modal, presses Tab, focus escapes behind the
backdrop. They're tabbing through invisible content they can't see.

```html
<!-- ❌ BAD — focus escapes the modal -->
<div class="modal" role="dialog" aria-modal="true">
  <h2>Confirm action</h2>
  <button>Cancel</button>
  <button>OK</button>
</div>

<!-- ✅ FIX — use native <dialog> which handles focus trap automatically -->
<dialog id="confirm-dialog">
  <h2>Confirm action</h2>
  <button>Cancel</button>
  <button>OK</button>
</dialog>
<script>
  document.getElementById('confirm-dialog').showModal();
  // Native <dialog> traps focus, returns focus on close, handles Escape
</script>
```

**If you must use a custom modal:**
1. On open: move focus to first focusable element inside
2. Trap Tab: last element → Tab → first element; first element → Shift+Tab → last
3. Escape closes the modal
4. On close: return focus to the trigger element
5. `aria-modal="true"` + `role="dialog"`

**SC violated:** 2.1.2 No Keyboard Trap, 2.4.3 Focus Order, 4.1.2

---

## AP-K4: Focus not returned after closing overlay

**What happens:** User opens a dropdown, selects an option, dropdown closes,
focus jumps to `<body>`. The user is lost — they must Tab all the way back
to where they were.

```javascript
// ❌ BAD — closes menu but doesn't restore focus
function closeMenu() {
  menu.hidden = true;
}

// ✅ FIX — return focus to the trigger
function closeMenu() {
  menu.hidden = true;
  triggerButton.focus();
}
```

**SC violated:** 2.4.3 Focus Order
**Applies to:** Dropdowns, modals, tooltips, date pickers, comboboxes.

---

## AP-K5: Custom select/dropdown keyboard-inaccessible

**What happens:** A styled `<div>` dropdown opens on click, shows options,
but arrow keys don't navigate, Enter doesn't select, Escape doesn't close.
Keyboard users are stuck.

```html
<!-- ❌ BAD — looks like a select but acts like a div -->
<div class="custom-select" onclick="toggleOptions()">
  <span>Choose option</span>
  <ul class="options">
    <li onclick="select('a')">Option A</li>
    <li onclick="select('b')">Option B</li>
  </ul>
</div>

<!-- ✅ FIX — use native <select> when possible -->
<label for="my-select">Choose option</label>
<select id="my-select">
  <option value="a">Option A</option>
  <option value="b">Option B</option>
</select>

<!-- If custom styling is required, use the WAI-ARIA Listbox pattern:
     - role="listbox" + role="option"
     - Arrow keys move focus
     - Enter/Space select
     - Escape closes
     - aria-activedescendant or roving tabindex
     See: https://www.w3.org/WAI/ARIA/apg/patterns/listbox/ -->
```

**SC violated:** 2.1.1, 4.1.2

---

## AP-K6: tabindex > 0

**What happens:** Positive tabindex forces the element to receive focus
**before everything else on the page**, regardless of DOM order. This
creates unpredictable tab order that confuses all keyboard users.

```html
<!-- ❌ BAD — this button gets focus before the nav, header, everything -->
<button tabindex="5">Submit</button>

<!-- ✅ FIX — use tabindex="0" or no tabindex at all -->
<button>Submit</button>
<!-- Place it in the correct DOM position to control order naturally -->
```

**SC violated:** 2.4.3 Focus Order
**axe-core rule:** `tabindex`

---

## AP-K7: Keyboard trap in third-party widget

**What happens:** An embedded widget (video player, map, rich text editor,
CAPTCHA) captures keyboard focus and never releases it. Tab is consumed by
the widget, Escape does nothing.

```html
<!-- ❌ BAD — iframe with no escape mechanism -->
<iframe src="https://maps.example.com/embed" title="Location map"></iframe>

<!-- ✅ FIX — provide instructions and skip mechanism -->
<p>Interactive map below. <a href="#after-map">Skip map</a></p>
<iframe src="https://maps.example.com/embed"
        title="Location map"
        tabindex="0"></iframe>
<div id="after-map" tabindex="-1"></div>
```

**SC violated:** 2.1.2 No Keyboard Trap
**Mitigation:** Always provide a skip link before potentially trapping widgets.

---

## AP-K8: Sticky header obscures focused element

**What happens:** User tabs through page content and focus moves behind a
fixed header or sticky banner. The focused element is technically visible in
the DOM but visually hidden behind the overlay.

```css
/* ❌ BAD — no compensation for sticky header */
header {
  position: fixed;
  top: 0;
  height: 60px;
}

/* ✅ FIX — scroll padding prevents focus from hiding behind header */
html {
  scroll-padding-top: 80px; /* header height + buffer */
}

/* Also consider for sticky footers: */
html {
  scroll-padding-bottom: 60px;
}
```

**SC violated:** 2.4.11★ Focus Not Obscured (Minimum) — New in WCAG 2.2

---

## AP-K9: Drag-only interaction without keyboard alternative

**What happens:** Sortable list, Kanban board, or slider that only works by
mouse drag. Keyboard users can't reorder, move, or adjust anything.

```html
<!-- ❌ BAD — drag only -->
<ul class="sortable" ondragstart="...">
  <li draggable="true">Item 1</li>
  <li draggable="true">Item 2</li>
</ul>

<!-- ✅ FIX — provide keyboard alternative -->
<ul class="sortable">
  <li>
    Item 1
    <button aria-label="Move Item 1 up" onclick="moveUp(0)">↑</button>
    <button aria-label="Move Item 1 down" onclick="moveDown(0)">↓</button>
  </li>
  <li>
    Item 2
    <button aria-label="Move Item 2 up" onclick="moveUp(1)">↑</button>
    <button aria-label="Move Item 2 down" onclick="moveDown(1)">↓</button>
  </li>
</ul>
```

**SC violated:** 2.5.7★ Dragging Movements (AA) — New in WCAG 2.2, 2.1.1 Keyboard

---

## Quick Detection Checklist

- [ ] Search CSS for `outline: none` or `outline: 0` — is there a `:focus-visible` replacement?
- [ ] Search JS for `onclick` — does every handler have a `keydown`/`keypress` equivalent?
- [ ] Any `<div>` or `<span>` with click handlers? Should be `<button>` or `<a>`.
- [ ] Any modal/dialog? Does it trap focus and return focus on close?
- [ ] Any `tabindex` > 0? Almost always wrong.
- [ ] Any `position: fixed` or `position: sticky`? Check `scroll-padding-top`.
- [ ] Any drag-and-drop? Is there a button/keyboard alternative?
- [ ] Any embedded iframes? Can the user Tab out of them?

---

*See also: `anti-patterns/anti-patterns.md` for the master anti-pattern index.*
