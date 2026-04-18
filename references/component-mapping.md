---
applyTo: "**/*.tsx,**/*.jsx,**/*.html,**/*.vue,**/*.svelte"
description: "Maps common UI components to the WCAG SC and skill files they must satisfy. Use when building or reviewing components."
tags:
  - accessibility
  - wcag22
  - components
  - reference
---

# Component → WCAG SC Mapping

Use this reference to quickly identify which WCAG criteria and skill files apply to a specific component type.

---

## Interactive Components

### Button
**Skill files:** GL-2.1, GL-4.1, anti-patterns.md (1.1, 1.2)
| SC | Name | Level | Key requirement |
|---|---|---|---|
| 2.1.1 | Keyboard | A | Focusable, activatable with Enter + Space |
| 4.1.2 | Name, Role, Value | A | Accessible name, button role |
| 2.4.7 | Focus Visible | AA | Visible focus indicator |
| 2.5.8 | Target Size (Minimum) | AA | ≥24×24px ★ |

### Link
**Skill files:** GL-2.4, GL-4.1
| SC | Name | Level | Key requirement |
|---|---|---|---|
| 2.4.4 | Link Purpose (In Context) | A | Descriptive link text |
| 4.1.2 | Name, Role, Value | A | Accessible name, link role |
| 1.4.1 | Use of Color | A | Not distinguished by color alone |
| 2.5.8 | Target Size (Minimum) | AA | ≥24×24px (inline links exempt) ★ |

### Form / Input
**Skill files:** GL-1.3, GL-3.3, GL-2.1, GL-4.1, anti-patterns.md (3.1-3.4)
| SC | Name | Level | Key requirement |
|---|---|---|---|
| 3.3.2 | Labels or Instructions | A | Visible `<label>` for every input |
| 1.3.1 | Info and Relationships | A | Programmatic label association |
| 1.3.5 | Identify Input Purpose | AA | `autocomplete` on personal data |
| 3.3.1 | Error Identification | A | Errors described in text |
| 3.3.3 | Error Suggestion | AA | Suggest corrections |
| 3.3.4 | Error Prevention | AA | Reversible for legal/financial |
| 3.3.7 | Redundant Entry | A | Don't re-ask previous data ★ |
| 2.1.1 | Keyboard | A | All controls keyboard-operable |
| 4.1.2 | Name, Role, Value | A | States communicated (`aria-invalid`, `aria-required`) |

### Modal / Dialog
**Skill files:** GL-2.1, GL-2.4, GL-4.1, anti-patterns.md (4.3)
| SC | Name | Level | Key requirement |
|---|---|---|---|
| 2.1.1 | Keyboard | A | Full keyboard operation |
| 2.1.2 | No Keyboard Trap | A | Escape key closes dialog |
| 2.4.3 | Focus Order | A | Focus moves into and returns from dialog |
| 4.1.2 | Name, Role, Value | A | `role="dialog"` + `aria-label/labelledby` |
| 2.4.7 | Focus Visible | AA | Focus visible inside dialog |

**APG Pattern:** Dialog (Modal) — https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/

### Navigation / Header
**Skill files:** GL-2.4, GL-3.2
| SC | Name | Level | Key requirement |
|---|---|---|---|
| 2.4.1 | Bypass Blocks | A | Skip-nav link or landmark |
| 2.4.5 | Multiple Ways | AA | At least 2 ways to find pages |
| 3.2.3 | Consistent Navigation | AA | Same position across pages |
| 3.2.6 | Consistent Help | A | Help mechanism in consistent location ★ |
| 2.4.11 | Focus Not Obscured | AA | Sticky nav doesn't cover focus ★ |

### Tabs
**Skill files:** GL-2.1, GL-4.1
| SC | Name | Level | Key requirement |
|---|---|---|---|
| 2.1.1 | Keyboard | A | Arrow keys to switch tabs |
| 4.1.2 | Name, Role, Value | A | `role="tablist/tab/tabpanel"`, `aria-selected` |
| 2.4.3 | Focus Order | A | Tab → panel content logical |

**APG Pattern:** Tabs — https://www.w3.org/WAI/ARIA/apg/patterns/tabs/

### Accordion / Disclosure
**Skill files:** GL-2.1, GL-4.1
| SC | Name | Level | Key requirement |
|---|---|---|---|
| 2.1.1 | Keyboard | A | Enter/Space toggles |
| 4.1.2 | Name, Role, Value | A | `aria-expanded` state |
| 4.1.3 | Status Messages | AA | State change announced |

**APG Pattern:** Accordion / Disclosure

### Menu / Menubar
**Skill files:** GL-2.1, GL-4.1, GL-2.4
| SC | Name | Level | Key requirement |
|---|---|---|---|
| 2.1.1 | Keyboard | A | Arrow key navigation |
| 4.1.2 | Name, Role, Value | A | `role="menu/menuitem"`, `aria-haspopup` |
| 2.4.3 | Focus Order | A | Logical focus management |

**APG Pattern:** Menu and Menubar — https://www.w3.org/WAI/ARIA/apg/patterns/menubar/

---

## Content Components

### Image
**Skill files:** GL-1.1
| SC | Name | Level | Key requirement |
|---|---|---|---|
| 1.1.1 | Non-text Content | A | `alt` text (informative) or `alt=""` (decorative) |

### Data Table
**Skill files:** GL-1.3, GL-2.1
| SC | Name | Level | Key requirement |
|---|---|---|---|
| 1.3.1 | Info and Relationships | A | `<th>`, `<caption>`, `scope` attributes |
| 2.1.1 | Keyboard | A | Sortable/interactive tables keyboard-operable |

**APG Pattern:** Table — https://www.w3.org/WAI/ARIA/apg/patterns/table/
**APG Pattern:** Grid (for interactive tables) — https://www.w3.org/WAI/ARIA/apg/patterns/grid/

### Video / Audio
**Skill files:** GL-1.2, GL-1.4
| SC | Name | Level | Key requirement |
|---|---|---|---|
| 1.2.1 | Audio/Video-only | A | Transcript for audio-only, alt for video-only |
| 1.2.2 | Captions (Prerecorded) | A | Synchronized captions |
| 1.2.3 | Audio Description | A | Description of visual content |
| 1.2.5 | Audio Description (Prerecorded) | AA | Audio description track |
| 1.4.2 | Audio Control | A | Mechanism to pause/stop |

---

## Dynamic Components

### Toast / Notification
**Skill files:** GL-4.1, anti-patterns.md (2.2)
| SC | Name | Level | Key requirement |
|---|---|---|---|
| 4.1.3 | Status Messages | AA | `role="status"` (polite) or `role="alert"` (urgent) |
| 2.2.1 | Timing Adjustable | A | Auto-dismiss must be pausable |

### Drag & Drop / Sortable List
**Skill files:** GL-2.5, GL-2.1, anti-patterns.md (5.1)
| SC | Name | Level | Key requirement |
|---|---|---|---|
| 2.5.7 | Dragging Movements | AA | Single-pointer alternative (move up/down buttons) ★ |
| 2.1.1 | Keyboard | A | Keyboard-only reordering |
| 4.1.2 | Name, Role, Value | A | Position communicated |

### Carousel / Slider
**Skill files:** GL-2.2, GL-2.5, GL-2.1
| SC | Name | Level | Key requirement |
|---|---|---|---|
| 2.2.2 | Pause Stop Hide | A | Auto-play must be pausable |
| 2.1.1 | Keyboard | A | Previous/Next with keyboard |
| 2.5.8 | Target Size (Minimum) | AA | Controls ≥24×24px ★ |
| 4.1.2 | Name, Role, Value | A | Current slide announced |

**APG Pattern:** Carousel — https://www.w3.org/WAI/ARIA/apg/patterns/carousel/

---

## Authentication Components

### Login / Auth
**Skill files:** GL-3.3 (SC 3.3.8), GL-2.1, GL-1.3
| SC | Name | Level | Key requirement |
|---|---|---|---|
| 3.3.8 | Accessible Authentication | AA | No cognitive test, allow paste + password managers ★ |
| 3.3.2 | Labels or Instructions | A | Fields labeled |
| 1.3.5 | Identify Input Purpose | AA | `autocomplete="username"`, `autocomplete="current-password"` |
| 2.1.1 | Keyboard | A | All auth flow keyboard-operable |

---

## CSS / Styling

### Global Styles
**Skill files:** GL-1.4, GL-2.4, anti-patterns.md (4.1)
| SC | Name | Level | Key requirement |
|---|---|---|---|
| 1.4.3 | Contrast (Minimum) | AA | Text ≥4.5:1, large text ≥3:1 |
| 1.4.11 | Non-text Contrast | AA | UI components ≥3:1 |
| 1.4.10 | Reflow | AA | No horizontal scroll at 320px |
| 1.4.12 | Text Spacing | AA | No content loss with text spacing override |
| 2.4.7 | Focus Visible | AA | `:focus-visible` on all interactive elements |
| 2.4.11 | Focus Not Obscured | AA | No sticky element covers focus ★ |

### Animations
**Skill files:** GL-2.3, GL-1.4
| SC | Name | Level | Key requirement |
|---|---|---|---|
| 2.3.1 | Three Flashes | A | No content flashes >3 times/second |
| 2.3.3 | Animation from Interactions | AAA | `prefers-reduced-motion` respected |
