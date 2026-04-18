---
name: gl-2-2-enough-time
applyTo: "**/*timer*, **/*session*, **/*timeout*, **/*carousel*, **/*animation*, **/*marquee*, **/*auto*"
description: "WCAG 2.2 Guideline 2.2 — Enough Time. USE THIS SKILL whenever you implement: session timeouts, auto-redirect, auto-updating content, carousels with auto-advance, marquee/scrolling text, countdown timers, or any content that moves/changes automatically. If content disappears, auto-advances, or has a time limit — this skill applies. Users must be able to pause, stop, extend, or disable time limits."
globs:
  - "**/*timer*"
  - "**/*session*"
  - "**/*timeout*"
  - "**/*carousel*"
  - "**/*animation*"
  - "**/*marquee*"
tags:
  - accessibility
  - wcag22
  - gl-2-2
---

# Guideline 2.2 — Enough Time

**Principle:** 2 — Operable
**Source:** https://www.w3.org/TR/WCAG22/#enough-time
**SC in this guideline:** 6 (2 A, 0 AA, 4 AAA)
**axe-core coverage:** 0 automated, 0 partial, 6 manual-only

---

## Quick Reference — Level A + AA Criteria

| SC | Name | Level | Test Type | axe-core |
|---|---|---|---|---|
| 2.2.1 | Timing Adjustable | A | Manual | — |
| 2.2.2 | Pause, Stop, Hide | A | Manual | — |

---

## SC 2.2.1 — Timing Adjustable

**Level:** A
**Applies to:** session timeouts, form submission deadlines, timed quizzes, auto-logout
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html

### Requirement

For each time limit set by content, the user must be able to: turn it off, adjust it (at least 10× the default), or be warned at least 20 seconds before expiration and given a simple action to extend (at least 10 times). Exceptions: real-time events, essential timing, >20 hours.

### Do This ✅

1. Warn users before session timeout with a dialog offering to extend
2. Provide at least 20 seconds to respond
3. Allow at least 10 extensions

```jsx
function SessionTimeoutWarning({ onExtend, onLogout }) {
  const [secondsLeft, setSecondsLeft] = useState(120);

  return (
    <dialog open aria-labelledby="timeout-title" role="alertdialog">
      <h2 id="timeout-title">Session expiring</h2>
      <p>Your session will expire in {secondsLeft} seconds.</p>
      <button onClick={onExtend} autoFocus>
        Extend session
      </button>
      <button onClick={onLogout}>Log out</button>
    </dialog>
  );
}
```

### Don't Do This ❌ (Anti-Patterns)

```jsx
{/* ❌ Silent logout with no warning */}
setTimeout(() => {
  window.location.href = '/logout';
}, 15 * 60 * 1000);
```

### axe-core Automation

- **No axe-core coverage.** Timing behavior requires runtime testing.

### Manual Test Steps

1. Identify all time-limited functionality
2. Wait for the time limit to approach — verify a warning appears ≥20s before expiration
3. Extend the time — verify it can be extended at least 10 times
4. **Pass criterion:** Time limits are adjustable or user is warned with extension option
5. **Fail criterion:** Time expires silently or without adjustment option

---

## SC 2.2.2 — Pause, Stop, Hide

**Level:** A
**Applies to:** auto-playing carousels, scrolling tickers, animated content, auto-updating feeds
**Source:** https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html

### Requirement

For moving, blinking, or scrolling content that starts automatically and lasts >5 seconds: provide a mechanism to pause, stop, or hide it. For auto-updating content: provide a mechanism to pause, stop, hide, or control the update frequency.

### Do This ✅

1. Carousels must have a pause button
2. Auto-updating feeds must have a pause mechanism
3. Respect `prefers-reduced-motion`

```jsx
function Carousel({ slides }) {
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = setInterval(() => advanceSlide(), 5000);
    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  return (
    <section aria-roledescription="carousel" aria-label="Featured products">
      <button
        onClick={() => setIsPaused(!isPaused)}
        aria-label={isPaused ? 'Play carousel' : 'Pause carousel'}
      >
        {isPaused ? '▶' : '⏸'}
      </button>
      {/* slides render here */}
    </section>
  );
}
```

### Don't Do This ❌ (Anti-Patterns)

```jsx
{/* ❌ Auto-advancing carousel with no pause control */}
useEffect(() => {
  setInterval(() => setIndex(i => i + 1), 3000);
}, []);

{/* ❌ CSS animation with no stop */}
<div className="marquee-scroll">Breaking news ticker...</div>
```

```css
/* ❌ Ignoring motion preferences */
.marquee-scroll {
  animation: scroll 10s linear infinite;
}
/* ✅ Add reduced motion */
@media (prefers-reduced-motion: reduce) {
  .marquee-scroll { animation: none; }
}
```

### axe-core Automation

- **No axe-core coverage.** Requires observing runtime behavior over time.

### Manual Test Steps

1. Identify all auto-moving, auto-scrolling, or auto-updating content on the page
2. Verify each has a visible pause/stop mechanism
3. Activate the pause control — verify content stops
4. **Pass criterion:** All auto-playing content can be paused/stopped
5. **Fail criterion:** Any auto-playing content >5s with no pause control

### Dependencies

- Cross-ref: SC 2.3.1 (animations must also not flash >3 times per second)

---

## Level AAA Criteria (Optional)

> **AAA Notice:** The following criteria are Level AAA and are NOT required for
> legal conformance. Apply only when explicitly requested.

### SC 2.2.3 — No Timing (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/no-timing.html
Timing is not an essential part of any activity, except for synchronized media and real-time events.

### SC 2.2.4 — Interruptions (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/interruptions.html
Interruptions (alerts, notifications) can be postponed or suppressed by the user, except for emergencies.

### SC 2.2.5 — Re-authenticating (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/re-authenticating.html
When an authenticated session expires, the user can continue their activity without loss of data after re-authenticating.

### SC 2.2.6 — Timeouts (AAA)

**Source:** https://www.w3.org/WAI/WCAG22/Understanding/timeouts.html
Users are warned of the duration of any user inactivity that could cause data loss, unless data is preserved for >20 hours.
