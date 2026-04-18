---
applyTo: "**/*.tsx,**/*.jsx,**/*.html,**/*.vue,**/*.svelte,**/*.css,**/*.scss"
description: "The 9 success criteria new in WCAG 2.2. Quick reference with requirements and code patterns."
tags:
  - accessibility
  - wcag22
  - new-criteria
  - reference
---

# WCAG 2.2 New Success Criteria

**Source:** [VERIFIED] https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/
**WCAG 2.2:** W3C Recommendation, 12 December 2024
**New SC count:** 9 (6 Level A+AA, 3 Level AAA)
**Removed:** SC 4.1.1 Parsing (obsolete — browsers handle parsing)

---

## Level A (2 new)

### SC 3.2.6 — Consistent Help ★

**Requirement:** If a page provides help mechanisms (contact info, chat, FAQ link), they must appear in the same relative order across pages.

**Applies to:** Multi-page sites/apps with help features.

**Do this:**
```html
<!-- Footer with consistent help position across all pages -->
<footer>
  <nav aria-label="Help">
    <a href="/faq">FAQ</a>
    <a href="/contact">Contact us</a>
    <button onclick="openChat()">Live chat</button>
  </nav>
</footer>
```

**Key points:**
- Same relative order, not necessarily same position pixel-for-pixel
- Applies to help, contact, and support mechanisms
- Does not require providing help — only consistency IF help exists

---

### SC 3.3.7 — Redundant Entry ★

**Requirement:** Information previously entered by or provided to the user that is required again in the same process is either auto-populated or available for selection.

**Applies to:** Multi-step forms (checkout, registration wizards).

**Do this:**
```jsx
<fieldset>
  <legend>Billing Address</legend>
  <label>
    <input
      type="checkbox"
      checked={sameAsShipping}
      onChange={e => setSameAsShipping(e.target.checked)}
    />
    Same as shipping address
  </label>
  {!sameAsShipping && <AddressForm />}
</fieldset>
```

**Exceptions:** Re-entry is acceptable when essential for security (re-type password) or when previous info is no longer valid.

---

## Level AA (4 new)

### SC 2.4.11 — Focus Not Obscured (Minimum) ★

**Requirement:** When a UI component receives keyboard focus, it is not entirely hidden by author-created content (sticky headers, footers, chat widgets).

**Applies to:** Any page with sticky/fixed positioned elements.

**Do this:**
```css
html {
  scroll-padding-top: 80px;   /* sticky header height + buffer */
  scroll-padding-bottom: 80px; /* sticky footer height + buffer */
}
```

**Key points:**
- "Not entirely hidden" — partially obscured is acceptable at AA level
- Fully not obscured is AAA (SC 2.4.12)
- Common culprits: sticky headers, cookie banners, chat widgets

---

### SC 2.5.7 — Dragging Movements ★

**Requirement:** Any functionality that uses dragging can be achieved with a single pointer without dragging.

**Applies to:** Drag-and-drop, sliders, sortable lists, kanban boards, map panning.

**Do this:**
```jsx
{/* Provide move buttons alongside drag handle */}
{items.map((item, i) => (
  <div key={item.id} className="sortable-item">
    <DragHandle />
    <span>{item.name}</span>
    <button
      onClick={() => moveItem(i, i - 1)}
      disabled={i === 0}
      aria-label={`Move ${item.name} up`}
    >↑</button>
    <button
      onClick={() => moveItem(i, i + 1)}
      disabled={i === items.length - 1}
      aria-label={`Move ${item.name} down`}
    >↓</button>
  </div>
))}
```

**Exceptions:** Dragging is essential to the function (e.g., freehand drawing).

---

### SC 2.5.8 — Target Size (Minimum) ★

**Requirement:** Interactive targets are at least 24×24 CSS pixels, or have sufficient spacing from adjacent targets.

**Do this:**
```css
button, a, [role="button"], input, select, textarea {
  min-width: 24px;
  min-height: 24px;
}
```

**Exceptions:**
- Inline links in text blocks
- User-agent default controls (unmodified browser elements)
- Essential: specific size is essential to the information conveyed
- Spacing: target has ≥24px of spacing from other targets

**Note:** Enhanced target size (SC 2.5.5, AAA) requires 44×44px.

---

### SC 3.3.8 — Accessible Authentication (Minimum) ★

**Requirement:** No cognitive function test (pattern recognition, transcription, puzzle) is required for authentication, UNLESS an alternative method is available.

**Applies to:** Login pages, account recovery, 2FA.

**Do this:**
```html
<!-- Allow password managers -->
<input type="password" autocomplete="current-password" />

<!-- Allow paste in password fields (NEVER disable) -->
<!-- Allow passkey/biometric as alternative -->
<!-- Allow email magic link as alternative -->
```

**What's prohibited (without alternative):**
- Solving a CAPTCHA puzzle
- Memorizing and re-typing a code sent to another device
- Recognizing images ("select all traffic lights")

**What's allowed:**
- Typing username/password (supported by password managers)
- Copy-paste of OTP codes
- Biometric authentication
- Passkeys / WebAuthn
- Email/SMS link with auto-fill

---

## Level AAA (3 new)

### SC 2.4.12 — Focus Not Obscured (Enhanced) ★

**Requirement:** When focused, no part of the component is hidden by author-created content.

Stricter version of 2.4.11 — the focused element must be fully visible, not just partially.

---

### SC 2.4.13 — Focus Appearance ★

**Requirement:** Focus indicator must:
- Be at least 2 CSS pixels thick
- Have ≥3:1 contrast between focused and unfocused state

```css
:focus-visible {
  outline: 2px solid #1a73e8;
  outline-offset: 2px;
}
```

---

### SC 3.3.9 — Accessible Authentication (Enhanced) ★

**Requirement:** No cognitive function test for authentication. Period. No exceptions for "alternative method."

Stricter version of 3.3.8 — eliminates the "alternative method" escape hatch.

---

## Quick Reference Table

| SC | Name | Level | Primary impact |
|---|---|---|---|
| 3.2.6 | Consistent Help | **A** | Layout/navigation across pages |
| 3.3.7 | Redundant Entry | **A** | Multi-step forms |
| 2.4.11 | Focus Not Obscured (Min) | **AA** | Sticky/fixed positioned elements |
| 2.5.7 | Dragging Movements | **AA** | Drag-and-drop, sortable, sliders |
| 2.5.8 | Target Size (Minimum) | **AA** | Buttons, links, controls < 24px |
| 3.3.8 | Accessible Auth (Min) | **AA** | Login, CAPTCHA, 2FA |
| 2.4.12 | Focus Not Obscured (Enh) | **AAA** | Sticky/fixed elements (stricter) |
| 2.4.13 | Focus Appearance | **AAA** | Focus indicator styling |
| 3.3.9 | Accessible Auth (Enh) | **AAA** | Login (stricter, no exceptions) |
