---
name: gl-2-1-keyboard
applyTo: "**/*.tsx, **/*.jsx, **/*.html, **/*.js, **/*.ts, **/*modal*, **/*dialog*, **/*drawer*, **/*popup*"
description: "WCAG 2.2 Guideline 2.1 — Keyboard Accessible. USE THIS SKILL whenever you create or modify any interactive element: buttons, links, modals, dialogs, menus, tabs, accordions, custom widgets, or any element with onClick/onKeyDown. Covers Tab order, Enter/Space activation, Escape to close, arrow key navigation, focus trapping in modals, and keyboard trap prevention. If a user needs to click it, they also need to keyboard it — this skill tells you how."
globs:
  - "**/*.tsx"
  - "**/*.jsx"
  - "**/*.html"
  - "**/*.js"
  - "**/*.ts"
  - "**/*modal*"
  - "**/*dialog*"
tags:
  - accessibility
  - wcag22
  - gl-2-1
---

# Guideline 2.1 — Keyboard Accessible

**Principle:** 2 — Operable
**Source:** https://www.w3.org/TR/WCAG22/#keyboard-accessible
**SC in this guideline:** 4 (3 A, 0 AA, 1 AAA)
**axe-core coverage:** 0 automated, 0 partial, 4 manual-only

---

## Quick Reference — Level A + AA Criteria

| SC | Name | Level | Test Type | axe-core |
|---|---|---|---|---|
| 2.1.1 | Keyboard | A | Manual | — |
| 2.1.2 | No Keyboard Trap | A | Manual | — |
| 2.1.4 | Character Key Shortcuts | A | Manual | — |

---

## SC 2.1.1 — Keyboard

**Level:** A
**Applies to:** every interactive element — buttons, links, form controls, custom widgets, drag & drop
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html

### Requirement

All functionality must be operable through a keyboard interface without requiring specific timings for individual keystrokes. Exception: functionality that depends on the path of movement (e.g., freehand drawing).

### Do This ✅

1. Use native HTML elements (`<button>`, `<a>`, `<input>`, `<select>`) — they have keyboard support built in
2. For custom interactive elements: add `tabIndex={0}` + keyboard event handlers
3. Every `onClick` must have a corresponding `onKeyDown` for Enter and Space

```jsx
{/* ✅ Native button — keyboard accessible by default */}
<button onClick={handleSubmit}>Submit</button>

{/* ✅ Native link — keyboard accessible by default */}
<a href="/dashboard">Go to Dashboard</a>

{/* ✅ Custom interactive element with full keyboard support */}
<div
  role="button"
  tabIndex={0}
  onClick={handleDelete}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleDelete(e);
    }
  }}
>
  Delete Item
</div>
```

### Don't Do This ❌ (Anti-Patterns)

1. `onClick` without keyboard handler on non-native elements
2. Using `onMouseDown`/`onMouseUp` without keyboard equivalents
3. Drag-and-drop without keyboard alternative

```jsx
{/* ❌ Not keyboard accessible — div has no keyboard behavior */}
<div className="card" onClick={() => navigate('/detail')}>
  <h3>Product</h3>
</div>

{/* ❌ Mouse-only event */}
<div onMouseDown={startDrag} onMouseUp={endDrag}>
  Drag me
</div>
```

**Why AI makes this mistake:** AI generates `onClick` on `<div>`/`<span>` because training data shows this pattern extensively. The AI does not recognize the missing keyboard contract.

### axe-core Automation

- **No axe-core coverage.** Keyboard testing requires manual interaction.

### Manual Test Steps

1. Unplug/disable mouse. Navigate the entire page with Tab, Shift+Tab, Enter, Space, Escape, Arrow keys
2. Verify every interactive element is reachable with Tab
3. Verify every actionable element activates with Enter or Space
4. Verify all custom widgets follow ARIA APG keyboard patterns
5. **Pass criterion:** All functionality operable by keyboard alone
6. **Fail criterion:** Any interactive element unreachable or inoperable by keyboard

### Dependencies

- Required with: SC 4.1.2 (custom interactive elements need both keyboard support AND proper name/role)
- Cross-ref: SC 2.4.7 (keyboard users need visible focus)
- Cross-ref: SC 2.4.3 (focus order must be logical)

---

## SC 2.1.2 — No Keyboard Trap

**Level:** A
**Applies to:** modals, dialogs, drawers, iframes, embedded widgets, rich text editors
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html

### Requirement

If keyboard focus enters a component, the user must be able to move focus away using standard keyboard navigation (Tab, Shift+Tab, Escape, or documented keys). No component may trap focus permanently.

### Do This ✅

1. Modals: trap focus WITHIN the modal while open, but ALWAYS allow Escape to close
2. Return focus to the trigger element when modal closes
3. Use the native `<dialog>` element when possible — it handles trapping correctly

```jsx
{/* ✅ Native dialog — handles focus trap + Escape */}
function Modal({ isOpen, onClose, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      dialogRef.current?.showModal();
    } else {
      dialogRef.current?.close();
    }
  }, [isOpen]);

  return (
    <dialog ref={dialogRef} onClose={onClose}>
      {children}
      <button onClick={onClose}>Close</button>
    </dialog>
  );
}
```

### Don't Do This ❌ (Anti-Patterns)

```jsx
{/* ❌ Custom modal with no Escape handler and no focus return */}
{isOpen && (
  <div className="modal-overlay">
    <div className="modal-content">
      <p>Confirm delete?</p>
      <button onClick={handleConfirm}>Yes</button>
      {/* No close button, no Escape handler */}
    </div>
  </div>
)}
```

**Why AI makes this mistake:** AI generates modal markup but often omits the Escape handler, focus trapping logic, and focus return. The visual appearance works, but the keyboard contract is broken.

### axe-core Automation

- **No axe-core coverage.** Focus trapping requires sequential keyboard interaction testing.

### Manual Test Steps

1. Tab into the component
2. Attempt to Tab/Shift+Tab out — if it's a modal, focus should cycle within
3. Press Escape — modal/overlay must close
4. Verify focus returns to the trigger element
5. **Pass criterion:** User can enter and exit every component with standard keys
6. **Fail criterion:** Focus is stuck in any component with no way out

### Dependencies

- Required with: SC 2.4.3 (focus order within the trap must be logical)
- Cross-ref: SC 2.4.7 (trapped focus must still be visible)

---

## SC 2.1.4 — Character Key Shortcuts

**Level:** A
**Applies to:** single-character keyboard shortcuts (e.g., pressing "s" to save, "d" to delete)
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html

### Requirement

If a single character key shortcut exists, provide at least one of: (1) a mechanism to turn it off, (2) a mechanism to remap it, or (3) the shortcut is only active when the component has focus.

### Do This ✅

1. Prefer modifier-based shortcuts (Ctrl+S, Alt+D) over single-character shortcuts
2. If single-character shortcuts are needed, scope them to focused components only

```jsx
{/* ✅ Shortcut only active when component is focused */}
<div
  role="application"
  tabIndex={0}
  onKeyDown={(e) => {
    if (e.target === e.currentTarget) {
      if (e.key === 'd') deleteItem();
    }
  }}
>
  Press D to delete when focused
</div>

{/* ✅ Modifier-based shortcut — no conflict */}
useEffect(() => {
  const handler = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
      e.preventDefault();
      save();
    }
  };
  document.addEventListener('keydown', handler);
  return () => document.removeEventListener('keydown', handler);
}, []);
```

### Don't Do This ❌ (Anti-Patterns)

```jsx
{/* ❌ Global single-key shortcut — conflicts with screen readers and speech input */}
document.addEventListener('keydown', (e) => {
  if (e.key === 's') save();
  if (e.key === 'd') deleteItem();
});
```

### axe-core Automation

- **No axe-core coverage.** Requires code review of event listeners.

### Manual Test Steps

1. Check for single-character keyboard shortcuts (press individual letter keys)
2. If found, verify they can be turned off, remapped, or are scoped to focused component
3. **Pass criterion:** No unscoped single-character shortcuts or remapping is available
4. **Fail criterion:** Global single-character shortcuts with no off/remap option

---

## Level AAA Criteria (Optional)

> **AAA Notice:** The following criteria are Level AAA and are NOT required for
> legal conformance. Apply only when explicitly requested.

### SC 2.1.3 — Keyboard (No Exception) (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/keyboard-no-exception.html
All functionality is operable through keyboard with NO exceptions (even path-dependent input like freehand drawing must have a keyboard alternative).
