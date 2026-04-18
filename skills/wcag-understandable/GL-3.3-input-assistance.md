---
name: gl-3-3-input-assistance
applyTo: "**/*form*, **/*input*, **/*validation*, **/*login*, **/*auth*, **/*captcha*, **/*checkout*, **/*wizard*, **/*step*"
description: "WCAG 2.2 Guideline 3.3 — Input Assistance. USE THIS SKILL whenever you build: form validation, error messages, login/signup flows, CAPTCHA, multi-step checkout, password fields, or any input that can fail. Includes ★ SC 3.3.7 Redundant Entry and ★ SC 3.3.8 Accessible Authentication (new in WCAG 2.2). If users type data and can make mistakes — this skill tells you how to help them. Covers error identification, labels, suggestions, prevention, and authentication without cognitive tests."
globs:
  - "**/*form*"
  - "**/*input*"
  - "**/*validation*"
  - "**/*login*"
  - "**/*auth*"
  - "**/*captcha*"
  - "**/*checkout*"
  - "**/*wizard*"
tags:
  - accessibility
  - wcag22
  - gl-3-3
---

# Guideline 3.3 — Input Assistance

**Principle:** 3 — Understandable
**Source:** https://www.w3.org/TR/WCAG22/#input-assistance
**SC in this guideline:** 9 (3 A, 3 AA, 3 AAA)
**axe-core coverage:** 1 automated, 0 partial, 8 manual-only

---

## Quick Reference — Level A + AA Criteria

| SC | Name | Level | Test Type | axe-core |
|---|---|---|---|---|
| 3.3.1 | Error Identification | A | Manual | — |
| 3.3.2 | Labels or Instructions | A | Automated | `label, label-content-name-mismatch` |
| 3.3.3 | Error Suggestion | AA | Manual | — |
| 3.3.4 | Error Prevention (Legal, Financial, Data) | AA | Manual | — |
| 3.3.7 | Redundant Entry | A | Manual | — |
| 3.3.8 | Accessible Authentication (Minimum) | AA | Manual | — |

---

## SC 3.3.1 — Error Identification

**Level:** A
**Applies to:** all form validation
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html

### Requirement

When an input error is automatically detected, the item in error must be identified and the error described to the user in text. Do not rely on color alone to indicate errors.

### Do This ✅

1. Set `aria-invalid="true"` on the errored field
2. Provide a text error message linked via `aria-describedby`
3. Announce error count via `role="alert"` or `aria-live`
4. Move focus to the first error or to an error summary

```jsx
function FormField({ id, label, error, ...props }) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error && (
        <span id={`${id}-error`} className="error-message" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

{/* Usage */}
<FormField
  id="email"
  label="Email"
  type="email"
  error={errors.email ? "Please enter a valid email address" : null}
/>
```

### Don't Do This ❌ (Anti-Patterns)

```jsx
{/* ❌ Error shown only by color */}
<input style={{ borderColor: hasError ? 'red' : 'gray' }} />
{/* No text description, no aria-invalid, no programmatic association */}

{/* ❌ Generic error message */}
<div className="error">There are errors in the form</div>
{/* Doesn't identify which fields have errors */}
```

**Why AI makes this mistake:** AI generates red-border error indication because visual styling is easier to pattern-match than accessible error handling. The `aria-invalid` + `aria-describedby` pattern is less common in training data.

### axe-core Automation

- **No axe-core coverage for error identification.** axe-core checks labels but not error messaging patterns.

### Manual Test Steps

1. Trigger validation errors on all form fields
2. Verify each error is described in text (not just color/icon)
3. Verify `aria-invalid="true"` is set on errored fields
4. Verify error messages are programmatically associated with their fields
5. Verify screen reader announces errors
6. **Pass criterion:** All errors identified in text with programmatic association
7. **Fail criterion:** Any error relies on color/icon alone or lacks text description

### Dependencies

- Cross-ref: SC 1.4.1 (color alone is not sufficient — applies to errors)
- Cross-ref: SC 4.1.3 (error announcements via status messages)

---

## SC 3.3.2 — Labels or Instructions

**Level:** A
**Applies to:** all form controls
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html

### Requirement

Every form control must have a visible label or instructions. Placeholder text alone is NOT a label — it disappears on input and has insufficient contrast in most implementations.

### Do This ✅

1. Use `<label>` with `for`/`id` for every input
2. Add instruction text for complex inputs
3. Mark required fields visibly and programmatically

```html
<label for="password">Password</label>
<input id="password" type="password" aria-describedby="password-hint" required />
<span id="password-hint">Must be at least 8 characters with one number</span>

<!-- Required field indication -->
<label for="name">Full name <span aria-hidden="true">*</span></label>
<input id="name" type="text" required aria-required="true" />
```

### Don't Do This ❌ (Anti-Patterns)

```html
<!-- ❌ Placeholder as label -->
<input type="email" placeholder="Email address" />
<!-- No visible label, placeholder disappears on focus -->

<!-- ❌ Label not associated -->
<span>Email</span>
<input type="email" />
<!-- No for/id link — screen reader doesn't announce label -->
```

**Why AI makes this mistake:** Placeholder-as-label is the most common form pattern in AI training data. Most web forms in the wild use this anti-pattern.

### axe-core Automation

- **Rule IDs:** `label`, `label-content-name-mismatch`
- **What it catches:** Missing labels on form controls, label/name mismatches
- **What it misses:** Placeholder-only labels (technically has an accessible name via placeholder), missing instructions for complex inputs

### Manual Test Steps

1. Identify all form controls
2. Verify each has a visible persistent label (not just placeholder)
3. Verify labels are programmatically associated (`for`/`id` or wrapping `<label>`)
4. **Pass criterion:** Every form control has an associated visible label
5. **Fail criterion:** Any control has placeholder-only label or missing association

---

## SC 3.3.3 — Error Suggestion

**Level:** AA
**Applies to:** form validation where input format is known
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html

### Requirement

When an input error is detected and suggestions for correction are known, provide the suggestions to the user (unless it would jeopardize security).

### Do This ✅

```jsx
{/* ✅ Specific error suggestion */}
<span id="date-error" role="alert">
  Invalid date. Please use the format MM/DD/YYYY (e.g., 01/15/2024).
</span>

{/* ✅ Email format suggestion */}
<span id="email-error" role="alert">
  Invalid email. Please include an @ symbol (e.g., user@example.com).
</span>
```

### Don't Do This ❌ (Anti-Patterns)

```jsx
{/* ❌ Unhelpful error — no suggestion */}
<span className="error">Invalid input</span>
<span className="error">This field is required</span>
{/* Missing: what format is expected */}
```

### axe-core Automation

- **No axe-core coverage.** Error message quality requires human evaluation.

### Manual Test Steps

1. Enter invalid data in all fields with known formats (email, date, phone)
2. Verify error messages suggest the correct format
3. **Pass criterion:** All format-dependent errors include correction suggestions
4. **Fail criterion:** Generic "invalid" errors with no format guidance

---

## SC 3.3.4 — Error Prevention (Legal, Financial, Data)

**Level:** AA
**Applies to:** legal commitments, financial transactions, data modification/deletion
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html

### Requirement

For pages that cause legal commitments, financial transactions, or modify/delete user data: submissions must be reversible, OR data is checked and user can correct, OR a confirmation mechanism is provided before final submission.

### Do This ✅

```jsx
{/* ✅ Confirmation before delete */}
function DeleteAccount() {
  const [confirmed, setConfirmed] = useState(false);
  return confirmed ? (
    <dialog open aria-labelledby="confirm-title">
      <h2 id="confirm-title">Confirm account deletion</h2>
      <p>This action cannot be undone. All your data will be permanently deleted.</p>
      <button onClick={handleDelete}>Yes, delete my account</button>
      <button onClick={() => setConfirmed(false)} autoFocus>Cancel</button>
    </dialog>
  ) : (
    <button onClick={() => setConfirmed(true)}>Delete account</button>
  );
}

{/* ✅ Review step before purchase */}
{step === 'review' && (
  <section>
    <h2>Review your order</h2>
    {/* Show order summary */}
    <button onClick={() => setStep('cart')}>Go back and edit</button>
    <button onClick={handlePurchase}>Confirm purchase</button>
  </section>
)}
```

### axe-core Automation

- **No axe-core coverage.** Process flow testing required.

### Manual Test Steps

1. Attempt to submit financial/legal/data-deletion forms
2. Verify a review/confirmation step exists before final submission
3. Verify the user can go back and correct data
4. **Pass criterion:** Reversible, checkable, or confirmation provided
5. **Fail criterion:** Irreversible action with no confirmation

---

## SC 3.3.7 — Redundant Entry

**Level:** A
**Applies to:** multi-step forms, checkout flows, wizards
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html
**★ New in WCAG 2.2**

### Requirement

Information previously entered by or provided to the user in the same process must be either auto-populated or available for selection, unless re-entering is essential (e.g., password confirmation for security).

### Do This ✅

1. Auto-populate fields with data the user already provided
2. Offer "Same as shipping address" checkbox for billing
3. Pre-fill name/email from previous step

```jsx
{/* ✅ Checkbox to copy shipping to billing */}
<fieldset>
  <legend>Billing Address</legend>
  <label>
    <input
      type="checkbox"
      checked={sameAsShipping}
      onChange={(e) => setSameAsShipping(e.target.checked)}
    />
    Same as shipping address
  </label>
  {!sameAsShipping && (
    <>
      <label htmlFor="billing-street">Street</label>
      <input id="billing-street" type="text" />
    </>
  )}
</fieldset>
```

### Don't Do This ❌ (Anti-Patterns)

```jsx
{/* ❌ Requiring re-entry of shipping address for billing */}
{/* Step 1: user enters shipping address */}
{/* Step 2: empty billing address form — user must type everything again */}
```

### axe-core Automation

- **No axe-core coverage.** Process flow analysis required.

### Manual Test Steps

1. Complete a multi-step process
2. Verify previously entered data is auto-populated or selectable in later steps
3. **Pass criterion:** No redundant data entry required
4. **Fail criterion:** User must re-type previously provided information

---

## SC 3.3.8 — Accessible Authentication (Minimum)

**Level:** AA
**Applies to:** login, registration, password reset, CAPTCHA, two-factor authentication
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html
**★ New in WCAG 2.2**

### Requirement

Authentication must not require a cognitive function test (memorization, transcription, calculation, puzzle-solving) unless: (1) an alternative method is provided, (2) a mechanism helps the user complete it (password manager support, copy-paste allowed), or (3) it's an object recognition or personal content test.

### Do This ✅

1. Allow password managers to fill credentials (no `autocomplete="off"` on login fields)
2. Allow paste in password fields
3. Support passkeys / WebAuthn as an alternative
4. If CAPTCHA is used, provide audio and image alternatives

```html
<!-- ✅ Login form supporting password managers -->
<form method="post" action="/login">
  <label for="username">Username</label>
  <input id="username" name="username" type="text" autocomplete="username" />

  <label for="password">Password</label>
  <input id="password" name="password" type="password" autocomplete="current-password" />

  <button type="submit">Sign in</button>
</form>
```

### Don't Do This ❌ (Anti-Patterns)

```html
<!-- ❌ Blocks password managers -->
<input type="password" autocomplete="off" />

<!-- ❌ Blocks paste -->
<input type="password" onpaste="return false" />

<!-- ❌ Requires transcribing a code from email without paste -->
<p>Enter the 6-digit code from your email:</p>
<input type="text" maxlength="6" autocomplete="off" onpaste="return false" />
```

**Why AI makes this mistake:** AI applies `autocomplete="off"` as a "security" measure on login forms. It also generates `onpaste="return false"` for OTP fields, blocking assistive technology.

### axe-core Automation

- **No axe-core coverage.** Authentication flow testing required.

### Manual Test Steps

1. Attempt login using a password manager — verify credentials auto-fill
2. Attempt to paste into password and OTP fields — verify paste works
3. If CAPTCHA exists, verify an alternative is available
4. **Pass criterion:** Authentication doesn't require cognitive tests, or alternatives exist
5. **Fail criterion:** Password paste blocked, `autocomplete="off"` on login, unsolvable CAPTCHA

---

## Level AAA Criteria (Optional)

> **AAA Notice:** Apply only when explicitly requested.

### SC 3.3.5 — Help (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/help.html
Context-sensitive help is available for every form input.

### SC 3.3.6 — Error Prevention (All) (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-all.html
All form submissions (not just legal/financial) have review, correction, or confirmation steps.

### SC 3.3.9 — Accessible Authentication (Enhanced) (AAA) ★

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-enhanced.html
★ New in WCAG 2.2. Same as 3.3.8 but removes the object recognition and personal content exceptions. No cognitive function test at all.
