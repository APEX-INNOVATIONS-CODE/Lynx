# Anti-Pattern: ARIA Misuse

ARIA is the #1 source of false confidence in accessibility. Developers add
ARIA attributes thinking they "fix" accessibility, but incorrect ARIA is
**worse than no ARIA** — it actively misleads assistive technology.

> "No ARIA is better than bad ARIA." — WAI-ARIA Authoring Practices

---

## AP-A1: aria-label on non-interactive element

**What happens:** Screen reader announces the label but the element has no
role, so users can't interact with it and don't understand why it's announced.

```html
<!-- ❌ BAD — div is not interactive, aria-label is ignored or confusing -->
<div aria-label="Product price">$29.99</div>

<!-- ✅ FIX — use visible text; if grouping needed, use role="group" -->
<p>$29.99</p>
<!-- or if label is genuinely needed: -->
<div role="group" aria-label="Product price"><p>$29.99</p></div>
```

**SC violated:** 4.1.2 Name, Role, Value
**Why AI does this:** Models see `aria-label` in training data and apply it everywhere.

---

## AP-A2: role="button" without keyboard handler

**What happens:** Screen reader announces "button" but pressing Enter/Space
does nothing. The user hears a lie.

```html
<!-- ❌ BAD — announced as button, not keyboard-operable -->
<div role="button" onclick="doSomething()">Click me</div>

<!-- ✅ FIX — use a real button (gets keyboard + role for free) -->
<button type="button" onclick="doSomething()">Click me</button>

<!-- If you must use a div (you almost never must): -->
<div role="button" tabindex="0"
     onclick="doSomething()"
     onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();doSomething()}">
  Click me
</div>
```

**SC violated:** 2.1.1 Keyboard, 4.1.2 Name Role Value
**Why AI does this:** Models learn the role but forget the keyboard contract.

---

## AP-A3: aria-hidden="true" on focusable element

**What happens:** Screen reader skips the element but keyboard focus still
lands on it — the user focuses an invisible ghost. Complete disorientation.

```html
<!-- ❌ BAD — hidden from SR but still focusable -->
<button aria-hidden="true" onclick="close()">×</button>

<!-- ✅ FIX — if it should be hidden, make it actually unreachable -->
<button hidden onclick="close()">×</button>
<!-- or if it should be visible, remove aria-hidden -->
<button onclick="close()" aria-label="Close dialog">×</button>
```

**SC violated:** 4.1.2, 2.1.1, 1.3.1
**axe-core rule:** `aria-hidden-focus`

---

## AP-A4: Redundant ARIA that duplicates native semantics

**What happens:** No direct harm, but bloats code and signals the developer
doesn't understand native HTML — meaning real issues are likely nearby.

```html
<!-- ❌ REDUNDANT — native semantics already provide these -->
<nav role="navigation">
<button role="button">
<a href="/" role="link">
<input type="checkbox" role="checkbox">

<!-- ✅ FIX — just use the native element -->
<nav>
<button>
<a href="/">
<input type="checkbox">
```

**Why it matters:** Redundant ARIA is a code smell. If you see it, audit the
rest of the component — the developer was guessing at accessibility.

---

## AP-A5: aria-live on initial page load

**What happens:** When an `aria-live` region is present in the initial HTML
with content already inside, some screen readers announce it immediately on
page load, interrupting the normal reading flow.

```html
<!-- ❌ BAD — content inside aria-live on page load -->
<div aria-live="polite">Welcome to our site!</div>

<!-- ✅ FIX — start empty, inject content dynamically -->
<div aria-live="polite"></div>
<script>
  // Only inject after page is loaded and settled
  setTimeout(() => {
    document.querySelector('[aria-live]').textContent = 'Welcome!';
  }, 100);
</script>

<!-- Or better: only use for dynamic status updates -->
<div role="status"></div> <!-- implicitly aria-live="polite" -->
```

**SC violated:** 4.1.3 Status Messages

---

## AP-A6: Using aria-description (does not exist in WAI-ARIA 1.2)

**What happens:** The attribute is silently ignored. The user gets no
description at all. This is a **hallucinated attribute** commonly generated
by AI coding agents.

```html
<!-- ❌ BAD — aria-description is NOT in WAI-ARIA 1.2 -->
<button aria-description="Saves the current document">Save</button>

<!-- ✅ FIX — use aria-describedby pointing to visible or hidden text -->
<button aria-describedby="save-desc">Save</button>
<span id="save-desc" class="sr-only">Saves the current document</span>
```

**SC violated:** 4.1.2 (missing accessible description)
**Why AI does this:** LLMs interpolate from `aria-label` and `aria-labelledby`
to guess that `aria-description` exists. It doesn't.

---

## AP-A7: aria-expanded without state management

**What happens:** Screen reader always announces "collapsed" or "expanded"
but the state never changes when the user interacts, so they can't tell if
the menu is open or closed.

```html
<!-- ❌ BAD — aria-expanded is hardcoded, never updates -->
<button aria-expanded="false" onclick="toggleMenu()">Menu</button>

<!-- ✅ FIX — toggle the attribute in the handler -->
<button aria-expanded="false" onclick="toggleMenu(this)">Menu</button>
<script>
function toggleMenu(btn) {
  const expanded = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', String(!expanded));
  // ... show/hide the menu
}
</script>
```

**SC violated:** 4.1.2 Name, Role, Value

---

## AP-A8: role="presentation" / role="none" on element with children that need semantics

**What happens:** The role strips semantics from the element AND its required
children (like `<table>` → `<tr>`, `<td>`), making the content unreadable.

```html
<!-- ❌ BAD — strips table semantics, data becomes a meaningless text blob -->
<table role="presentation">
  <tr><th>Name</th><th>Email</th></tr>
  <tr><td>Alice</td><td>alice@example.com</td></tr>
</table>

<!-- ✅ FIX — if it's data, keep table semantics -->
<table>
  <caption>User contacts</caption>
  <tr><th scope="col">Name</th><th scope="col">Email</th></tr>
  <tr><td>Alice</td><td>alice@example.com</td></tr>
</table>

<!-- If it's truly a layout table (no data), role="presentation" is correct
     but DON'T use <th>, <caption>, or scope attributes -->
```

**SC violated:** 1.3.1 Info and Relationships, 4.1.2

---

## AP-A9: Missing required ARIA attributes for role

**What happens:** The role is announced but assistive technology can't convey
the state. For example, a `role="checkbox"` without `aria-checked` means the
screen reader says "checkbox" but can't tell the user if it's checked.

```html
<!-- ❌ BAD — checkbox without aria-checked -->
<div role="checkbox" tabindex="0">Accept terms</div>

<!-- ✅ FIX — include required attributes -->
<div role="checkbox" tabindex="0" aria-checked="false"
     onclick="toggleCheck(this)"
     onkeydown="if(event.key===' '){event.preventDefault();toggleCheck(this)}">
  Accept terms
</div>

<!-- ✅ BETTER — use native checkbox -->
<label><input type="checkbox"> Accept terms</label>
```

**Required attributes by role (common):**
- `checkbox` → `aria-checked`
- `combobox` → `aria-expanded`
- `slider` → `aria-valuenow`, `aria-valuemin`, `aria-valuemax`
- `switch` → `aria-checked`
- `tab` → `aria-selected`
- `treeitem` → `aria-expanded` (if expandable)

**SC violated:** 4.1.2

---

## Quick Detection Checklist

Use this during code review:

- [ ] Any `aria-*` on a `<div>` or `<span>` without a `role`?
- [ ] Any `role="button"` without `tabindex="0"` + key handlers?
- [ ] Any `aria-hidden="true"` on or containing focusable elements?
- [ ] Any `aria-expanded` that never changes value?
- [ ] Any `aria-description` or `aria-placeholder`? (hallucinated attributes)
- [ ] Any data `<table>` with `role="presentation"`?
- [ ] Any custom widget role missing required attributes?
- [ ] Any `aria-live` region with content on initial render?

---

*See also: `anti-patterns/anti-patterns.md` for the master anti-pattern index.*
