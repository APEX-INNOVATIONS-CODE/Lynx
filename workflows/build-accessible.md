---
applyTo: ""
description: "Workflow: build a new web component that is WCAG 2.2 AA compliant from the start."
tags:
  - accessibility
  - wcag22
  - workflow
  - build
---

# Workflow: Build an Accessible Component from Scratch

**Goal:** Create a component that passes WCAG 2.2 Level AA out of the box.
**When:** User asks to create a new component (form, modal, nav, card, etc.)

---

## Step 1: Identify Component Type → Load Skills

Before writing code, identify the component type and load relevant skills:

| Component | Skills to load |
|---|---|
| Form / Input | GL-1.3, GL-3.3, GL-2.1, GL-4.1, anti-patterns.md |
| Modal / Dialog | GL-2.1, GL-2.4, GL-1.3, GL-4.1, anti-patterns.md |
| Navigation / Header | GL-2.4, GL-3.2, GL-1.4 |
| Card / List item | GL-1.1, GL-2.5 (target size), GL-4.1 |
| Video / Audio | GL-1.2, GL-1.4 (audio control) |
| Carousel / Slider | GL-2.2, GL-2.5, GL-2.1 |
| Data table | GL-1.3, GL-2.1, GL-4.1 |
| Toast / Notification | GL-4.1 (status messages), GL-2.2 |
| Drag & drop | GL-2.5, GL-2.1 |
| Login / Auth | GL-3.3 (SC 3.3.8), GL-2.1, GL-1.3 |

**Checkpoint:** Skills loaded. Proceed with component type in mind.

---

## Step 2: HTML Structure First

1. **Use semantic HTML.** Choose the correct HTML element:
   - Button? → `<button>`
   - Link? → `<a href>`
   - Input? → `<input>` with `<label>`
   - Dialog? → `<dialog>` (native)
   - Navigation? → `<nav aria-label>`
   - Region? → `<main>`, `<header>`, `<footer>`, `<aside>`

2. **Add landmark roles** if not provided by HTML element.

3. **Set language** — ensure `<html lang="...">` is set (SC 3.1.1).

**Checkpoint:** HTML is semantic. No `<div>` for interactive elements.

---

## Step 3: Keyboard Interaction (SC 2.1.1)

For every interactive element:

- [ ] Focusable with Tab (native elements auto-focus; custom needs `tabindex="0"`)
- [ ] Activatable with Enter (links, buttons)
- [ ] Activatable with Space (buttons, checkboxes, switches)
- [ ] Arrow keys for composite widgets (tabs, menus, radio groups)
- [ ] Escape to close overlays (modals, dropdowns)
- [ ] No keyboard trap — Tab must exit every component

**Checkpoint:** Disconnect mouse. Test with keyboard only. All features work.

---

## Step 4: Labels and Names (SC 3.3.2, 4.1.2)

- [ ] Every `<input>` has a visible `<label for="...">`
- [ ] Every button has visible text or `aria-label`
- [ ] Every link has descriptive text (not "click here")
- [ ] Every image has appropriate `alt` (informative: descriptive / decorative: `alt=""`)
- [ ] `autocomplete` on identity fields (SC 1.3.5)

**Checkpoint:** Run `npx @axe-core/cli` — no label/name violations.

---

## Step 5: Focus Management (SC 2.4.7, 2.4.11★)

- [ ] All interactive elements have `:focus-visible` style
- [ ] Focus ring is ≥2px and ≥3:1 contrast
- [ ] No `outline: none` without replacement
- [ ] Sticky headers don't obscure focused elements (`scroll-padding-top`)
- [ ] Focus order matches visual order

**Checkpoint:** Tab through component — focus is always visible and logical.

---

## Step 6: Color and Contrast (SC 1.4.3, 1.4.11)

- [ ] Text contrast ≥4.5:1 (or ≥3:1 for large text)
- [ ] Non-text contrast ≥3:1 (borders, icons, focus rings)
- [ ] Color is not the only means of conveying information

**Checkpoint:** Contrast checker passes on all text and non-text elements.

---

## Step 7: Dynamic Content (SC 4.1.3)

- [ ] Error messages: `role="alert"` or `aria-live="assertive"`
- [ ] Status messages: `role="status"` or `aria-live="polite"`
- [ ] Loading states: announce start and completion
- [ ] Expanded/collapsed: `aria-expanded="true/false"`

**Checkpoint:** Screen reader announces all dynamic changes.

---

## Step 8: Responsive and Motion (SC 1.4.10, 2.3.3)

- [ ] Component works at 320px viewport width (no horizontal scroll)
- [ ] CSS animations respect `prefers-reduced-motion: reduce`
- [ ] Text can be resized to 200% without loss of content

**Checkpoint:** Test at 320px and with reduced motion enabled.

---

## Step 9: WCAG 2.2 New Criteria

- [ ] Target size ≥24×24px (SC 2.5.8 ★)
- [ ] Drag has click alternative (SC 2.5.7 ★ — if applicable)
- [ ] No cognitive function test in auth (SC 3.3.8 ★ — if applicable)
- [ ] Help mechanism in consistent location (SC 3.2.6 ★ — if applicable)
- [ ] No redundant entry in multi-step flow (SC 3.3.7 ★ — if applicable)

**Checkpoint:** All new WCAG 2.2 AA criteria verified.

---

## Step 10: Final Validation

1. **Automated:** Run axe-core — zero violations
2. **Keyboard:** Full Tab walkthrough — all elements accessible
3. **Screen reader:** Quick NVDA/VoiceOver test — announcements correct
4. **Visual:** Contrast + reflow + text spacing — all pass

**Final checkpoint:** Component is WCAG 2.2 Level AA compliant.
