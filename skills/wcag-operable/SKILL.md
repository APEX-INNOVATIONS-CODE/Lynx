---
name: wcag-operable
applyTo: "**/*.tsx, **/*.jsx, **/*.html, **/*.js, **/*.ts, **/*.css, **/*.scss, **/*modal*, **/*dialog*, **/*nav*, **/*drag*, **/*drop*"
description: "WCAG 2.2 Operable — how to make interactive elements, navigation, and keyboard/touch interactions accessible. USE THIS SKILL whenever you work with: onClick handlers, keyboard events, focus management, modals/dialogs, navigation menus, skip links, drag-and-drop, sortable lists, carousels, animations, or any interactive UI component. If you're writing an event handler, a modal, a button, a nav bar, or anything a user clicks/taps/drags — this skill applies."
globs:
  - "**/*.tsx"
  - "**/*.jsx"
  - "**/*.html"
  - "**/*.js"
  - "**/*.ts"
  - "**/*.css"
  - "**/*.scss"
  - "**/*modal*"
  - "**/*dialog*"
  - "**/*nav*"
  - "**/*drag*"
  - "**/*drop*"
tags:
  - accessibility
  - wcag22
  - operable
---

# WCAG 2.2 — Principle 2: Operable

**Definition:** User interface components and navigation must be operable.
Source: https://www.w3.org/TR/WCAG22/#operable
**Guidelines in this principle:** 5
**Success Criteria:** 14 Level A, 6 Level AA, 14 Level AAA (34 total)

---

## When This Skill Activates

This skill applies when the agent is working on files matching:
- `**/*.tsx, **/*.jsx, **/*.html` — any component with interactive elements
- `**/*.js, **/*.ts` — event handlers, keyboard shortcuts, gesture code
- `**/*.css, **/*.scss` — focus styles, animations, target size
- `**/*modal*, **/*dialog*, **/*drawer*` — focus traps, keyboard navigation
- `**/*nav*, **/*header*` — skip links, focus order, navigation
- `**/*drag*, **/*drop*, **/*sortable*` — drag alternatives (new in 2.2)

## Guidelines Index

| # | Guideline | File | SC Count | Key SC (A+AA) | Load When |
|---|---|---|---|---|---|
| 2.1 | Keyboard Accessible | `GL-2.1-keyboard.md` | 4 | 2.1.1, 2.1.2, 2.1.4 | Every interactive element, modals, custom widgets |
| 2.2 | Enough Time | `GL-2.2-enough-time.md` | 6 | 2.2.1, 2.2.2 | Timers, carousels, auto-refresh, sessions |
| 2.3 | Seizures and Physical Reactions | `GL-2.3-seizures.md` | 3 | 2.3.1 | Animations, flashing content, transitions |
| 2.4 | Navigable | `GL-2.4-navigable.md` | 13 | 2.4.1–2.4.7, 2.4.11★ | Focus management, skip links, headings, page titles |
| 2.5 | Input Modalities | `GL-2.5-input-modalities.md` | 8 | 2.5.1–2.5.4, 2.5.7★, 2.5.8★ | Drag & drop, touch, gestures, target size |

## Cross-Guideline Rules for Principle 2

These rules apply whenever ANY guideline in this principle is active:

1. **Every interactive element needs to work with keyboard alone** (SC 2.1.1). About 15% of web users can't use a mouse — motor disabilities, screen reader users, power users with RSI. If you handle `onClick`, also handle `onKeyDown` for Enter and Space on custom elements. Native `<button>` and `<a>` handle this automatically, which is why semantic HTML matters. Ref: https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html
2. **No keyboard traps** (SC 2.1.2). If a user Tabs into a modal and can't Tab or Escape out, they're stuck — the entire page becomes unusable. Modals need focus trapping with Escape to close + focus return to the trigger. Ref: https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html
3. **Focus needs to be visible** (SC 2.4.7). Without a focus indicator, keyboard users can't tell where they are on the page — it's like removing the mouse cursor. Provide `:focus-visible` styles instead of blanket `outline: none`. Ref: https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html
4. **Focus shouldn't be obscured by sticky headers/footers** (SC 2.4.11★, new in 2.2). When focus moves behind a sticky navbar, the user can't see what's focused. Use `scroll-padding-top` to offset. Ref: https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html
5. **Drag operations need single-pointer alternatives** (SC 2.5.7★, new in 2.2). Users with motor impairments often can't perform drag gestures. Provide move-up/move-down buttons or a click-based alternative. Ref: https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html
6. **Minimum target size is 24×24 CSS pixels** (SC 2.5.8★, new in 2.2). Small targets are hard to hit for users with tremors, limited dexterity, or using touch on mobile. Ref: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html

## Commonly Co-Activated Guidelines

When working on **modals/dialogs**, load together:
- `GL-2.1-keyboard` + `GL-2.4-navigable` because modals need focus trapping (SC 2.1.2), focus return on close (SC 2.4.3), and visible focus (SC 2.4.7)

When working on **navigation/header components**, load:
- `GL-2.4-navigable` + `GL-2.1-keyboard` because navigation needs skip links (SC 2.4.1), page titles (SC 2.4.2), and keyboard operability (SC 2.1.1)

When working on **drag & drop or sortable lists**, load:
- `GL-2.5-input-modalities` + `GL-2.1-keyboard` because drag must have pointer alternatives (SC 2.5.7★) and keyboard alternatives (SC 2.1.1)

When working on **animations/carousels**, load:
- `GL-2.2-enough-time` + `GL-2.3-seizures` because auto-advancing content needs pause controls (SC 2.2.2) and flash limits (SC 2.3.1)

## Priority Order

When context window is limited, load guidelines in this order:
1. **GL-2.1 Keyboard** — applies to every interactive element; failure = total blocker for keyboard users
2. **GL-2.4 Navigable** — highest SC count (13), cover focus management and page structure
3. **GL-2.5 Input Modalities** — contains 3 new-in-2.2 criteria (highest AI failure risk)
4. **GL-2.2 Enough Time** — load when timers or auto-play are present
5. **GL-2.3 Seizures** — load when animations or transitions are present

## Quick Example: #1 Mistake in This Principle

Using `<div>` for interactive elements instead of semantic HTML:

```jsx
{/* ❌ No keyboard access, no role, no focus */}
<div className="btn" onClick={handleClick}>Save</div>

{/* ✅ Keyboard, role, focus, click — all free */}
<button onClick={handleClick}>Save</button>
```

If you absolutely need a custom element:
```jsx
<div
  role="button"
  tabIndex={0}
  onClick={handleClick}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick(e);
    }
  }}
>
  Save
</div>
```

See `anti-patterns/anti-patterns.md` (Category 1) for the full breakdown.
