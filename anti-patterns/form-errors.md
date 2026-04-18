# Anti-Pattern: Form Errors

Forms are where accessibility failures have the highest **real-world impact**.
A broken navigation is annoying; a broken checkout form loses a sale. A broken
government form denies a citizen their rights.

---

## AP-F1: Error message not programmatically associated with field

**What happens:** The error text appears visually near the field, but screen
reader users don't hear it. They know something went wrong but not which
field or why.

```html
<!-- ❌ BAD — error is visually near the field but not linked -->
<label for="email">Email</label>
<input id="email" type="email">
<span class="error">Please enter a valid email</span>

<!-- ✅ FIX — link error with aria-describedby + aria-invalid -->
<label for="email">Email</label>
<input id="email" type="email"
       aria-invalid="true"
       aria-describedby="email-error">
<span id="email-error" class="error" role="alert">
  Please enter a valid email
</span>
```

**SC violated:** 3.3.1 Error Identification, 1.3.1 Info and Relationships
**axe-core:** Not detectable — requires manual review.

---

## AP-F2: Error indicated only by color

**What happens:** The input border turns red. Users with color vision
deficiency (8% of men) can't distinguish it from the normal state.

```css
/* ❌ BAD — red border is the only error indicator */
input.error { border-color: red; }

/* ✅ FIX — combine color with icon + text */
input.error {
  border-color: #d32f2f;
  border-width: 2px;
}
.error-icon::before {
  content: "⚠ ";
}
```

```html
<label for="name">Name</label>
<input id="name" class="error" aria-invalid="true" aria-describedby="name-err">
<span id="name-err" class="error-message">
  <span class="error-icon"></span>Name is required
</span>
```

**SC violated:** 1.4.1 Use of Color, 3.3.1 Error Identification

---

## AP-F3: Focus not moved to error on submit

**What happens:** User submits a form with errors. The page scrolls to top
or shows a banner, but focus stays on the submit button. Keyboard and screen
reader users don't know where the errors are.

```javascript
// ❌ BAD — shows error summary but doesn't move focus
function onSubmit() {
  if (!valid) {
    document.getElementById('error-summary').hidden = false;
  }
}

// ✅ FIX — move focus to error summary or first invalid field
function onSubmit() {
  if (!valid) {
    const summary = document.getElementById('error-summary');
    summary.hidden = false;
    summary.focus(); // summary needs tabindex="-1" to receive focus

    // OR: focus the first invalid field
    document.querySelector('[aria-invalid="true"]')?.focus();
  }
}
```

**SC violated:** 3.3.1 Error Identification, 2.4.3 Focus Order

---

## AP-F4: Placeholder used as label

**What happens:** The placeholder text disappears when the user starts typing.
Now they can't remember what the field is for. Screen readers may or may not
announce placeholder text depending on implementation.

```html
<!-- ❌ BAD — placeholder is the only "label" -->
<input type="email" placeholder="Enter your email">

<!-- ✅ FIX — always have a visible label -->
<label for="email">Email</label>
<input id="email" type="email" placeholder="e.g. user@example.com">
```

**SC violated:** 3.3.2 Labels or Instructions, 1.3.1 Info and Relationships
**axe-core rule:** `label` (detects missing label, but not placeholder-as-label)

---

## AP-F5: Missing autocomplete on identity fields

**What happens:** Users with motor or cognitive disabilities can't use browser
autofill, forcing them to type their name, email, address, credit card every
time. WCAG 2.2 requires `autocomplete` on all user-related input fields.

```html
<!-- ❌ BAD — no autocomplete on identity fields -->
<input type="text" name="fname">
<input type="email" name="email">
<input type="tel" name="phone">

<!-- ✅ FIX — add autocomplete with correct token -->
<input type="text" name="fname" autocomplete="given-name">
<input type="email" name="email" autocomplete="email">
<input type="tel" name="phone" autocomplete="tel">
```

**Common autocomplete values:**
| Field | autocomplete value |
|---|---|
| Full name | `name` |
| Given name | `given-name` |
| Family name | `family-name` |
| Email | `email` |
| Phone | `tel` |
| Street | `street-address` |
| Postal code | `postal-code` |
| Country | `country-name` |
| Credit card number | `cc-number` |
| Expiry | `cc-exp` |
| New password | `new-password` |
| Current password | `current-password` |

**SC violated:** 1.3.5 Identify Input Purpose (AA)
**axe-core rule:** `autocomplete-valid` (checks existing values, does NOT detect missing autocomplete)

---

## AP-F6: Error suggestion that doesn't help

**What happens:** The error message says "Invalid input" without explaining
what's wrong or how to fix it.

```html
<!-- ❌ BAD — useless error message -->
<span class="error">Invalid input</span>
<span class="error">This field is required</span>  <!-- which field? -->
<span class="error">Error</span>

<!-- ✅ FIX — specific, actionable error messages -->
<span class="error">Email must include an @ symbol (e.g., user@example.com)</span>
<span class="error">Password must be at least 8 characters</span>
<span class="error">Please select a delivery date in the future</span>
```

**SC violated:** 3.3.3 Error Suggestion (AA)

---

## AP-F7: Redundant entry across form steps

**What happens:** Multi-step form asks for the same information twice. Users
with cognitive or motor disabilities are forced to re-enter data they already
provided.

```html
<!-- ❌ BAD — Step 2 asks for email again after Step 1 already collected it -->
<fieldset>
  <legend>Step 2: Shipping</legend>
  <label for="email2">Confirm your email</label>
  <input id="email2" type="email">  <!-- user already entered this in Step 1 -->
</fieldset>

<!-- ✅ FIX — auto-populate or let user confirm pre-filled values -->
<fieldset>
  <legend>Step 2: Shipping</legend>
  <label for="email2">Email (from Step 1)</label>
  <input id="email2" type="email" value="user@example.com" readonly>
  <button type="button" onclick="enableEdit(this)">Edit</button>
</fieldset>
```

**SC violated:** 3.3.7★ Redundant Entry (A) — New in WCAG 2.2

---

## AP-F8: CAPTCHA without accessible alternative

**What happens:** Visual CAPTCHA blocks screen reader users. Audio CAPTCHA
blocks deaf users. Puzzle CAPTCHA blocks motor-impaired users. Most CAPTCHAs
fail multiple SC.

```html
<!-- ❌ BAD — image CAPTCHA with no alternatives -->
<img src="captcha.png" alt="CAPTCHA">
<input type="text" placeholder="Enter the text above">

<!-- ✅ FIX — use modern invisible CAPTCHA or provide alternatives -->
<!-- Option 1: reCAPTCHA v3 (invisible, no user interaction) -->
<script src="https://www.google.com/recaptcha/api.js?render=SITE_KEY"></script>

<!-- Option 2: hCaptcha Accessibility (has audio + cookie option) -->

<!-- Option 3: Honeypot field (no CAPTCHA at all) -->
<div style="position: absolute; left: -9999px;" aria-hidden="true">
  <label for="honeypot">Leave empty</label>
  <input type="text" id="honeypot" name="honeypot" tabindex="-1" autocomplete="off">
</div>
```

**SC violated:** 3.3.8★ Accessible Authentication (AA), 1.1.1 Non-text Content

---

## AP-F9: Password field blocks paste

**What happens:** Users who rely on password managers can't paste their
generated passwords. This forces them to type complex passwords manually,
which is a cognitive and motor barrier.

```html
<!-- ❌ BAD — prevents paste -->
<input type="password" onpaste="return false">
<input type="password" oncopy="return false" onpaste="return false">

<!-- ✅ FIX — allow paste (remove the handlers) -->
<input type="password" autocomplete="current-password">
```

**SC violated:** 3.3.8★ Accessible Authentication (Minimum), 3.3.9★ (Enhanced)

---

## Quick Detection Checklist

- [ ] Every `<input>` / `<select>` / `<textarea>` has a visible `<label>`?
- [ ] Every error message linked via `aria-describedby` + `aria-invalid`?
- [ ] Error states use more than just color? (icon, text, border width)
- [ ] Focus moves to error summary or first invalid field on submit?
- [ ] Identity fields have `autocomplete` attributes?
- [ ] Error messages are specific and actionable?
- [ ] Multi-step forms pre-populate data from previous steps?
- [ ] No CAPTCHA, or CAPTCHA has accessible alternative?
- [ ] Password fields allow paste?

---

*See also: `anti-patterns/anti-patterns.md` for the master anti-pattern index.*
