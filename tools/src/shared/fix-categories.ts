/**
 * Maps WCAG SC to fix categories for the audit-fix-enhance workflow.
 * 
 * - auto: deterministic fix, no user input needed
 * - semi-auto: agent proposes fix, user confirms content
 * - manual: cannot be fixed with code alone
 */

export type FixCategory = "auto" | "semi-auto" | "manual";

export interface FixInfo {
  category: FixCategory;
  description: string;
}

/**
 * SC → default fix category. Some SC have multiple possible categories
 * depending on the specific violation — this is the most common case.
 */
export const scFixCategory: Record<string, FixInfo> = {
  // Auto fixes — deterministic, safe
  "3.1.1": { category: "auto", description: "Add lang attribute to <html>" },
  "2.4.7": { category: "auto", description: "Add :focus-visible styles" },
  "2.4.11": { category: "auto", description: "Add scroll-padding-top for sticky headers" },
  "1.3.5": { category: "auto", description: "Add autocomplete attributes to identity fields" },
  "2.4.1": { category: "auto", description: "Add skip navigation link" },
  "2.4.3": { category: "auto", description: "Remove positive tabindex values" },

  // Semi-auto fixes — agent proposes, user confirms
  "1.1.1": { category: "semi-auto", description: "Add alt text to images (user confirms text)" },
  "3.3.2": { category: "semi-auto", description: "Add labels to form inputs (user confirms text)" },
  "4.1.2": { category: "semi-auto", description: "Add accessible names to interactive elements" },
  "2.4.4": { category: "semi-auto", description: "Improve link text (user confirms)" },
  "1.3.1": { category: "semi-auto", description: "Fix heading hierarchy / semantic structure" },
  "4.1.3": { category: "semi-auto", description: "Add aria-live to status messages" },
  "1.4.3": { category: "semi-auto", description: "Fix color contrast (may need design input)" },
  "1.4.11": { category: "semi-auto", description: "Fix non-text contrast" },
  "3.3.1": { category: "semi-auto", description: "Improve error identification messages" },
  "3.3.3": { category: "semi-auto", description: "Add error suggestions" },
  "3.3.4": { category: "semi-auto", description: "Add review step before submission" },
  "3.3.7": { category: "semi-auto", description: "Auto-populate previously entered data" },
  "2.5.7": { category: "semi-auto", description: "Add single-pointer alternative for drag" },
  "2.5.8": { category: "semi-auto", description: "Increase target size to 24x24px minimum" },
  "3.2.6": { category: "semi-auto", description: "Add consistent help mechanism" },

  // Manual fixes — code alone can't solve
  "1.2.1": { category: "manual", description: "Provide text alternative for audio/video" },
  "1.2.2": { category: "manual", description: "Add captions to video content" },
  "1.2.3": { category: "manual", description: "Add audio description or media alternative" },
  "1.2.4": { category: "manual", description: "Add live captions" },
  "1.2.5": { category: "manual", description: "Add audio descriptions to video" },
  "3.3.8": { category: "manual", description: "Replace cognitive function test in auth" },
  "3.1.5": { category: "manual", description: "Simplify content reading level (AAA)" },
};

/** Get the fix category for a SC. Defaults to semi-auto if unknown. */
export function getFixCategory(sc: string): FixInfo {
  return scFixCategory[sc] ?? { category: "semi-auto", description: "Review and fix for SC " + sc };
}
