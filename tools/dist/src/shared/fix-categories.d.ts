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
export declare const scFixCategory: Record<string, FixInfo>;
/** Get the fix category for a SC. Defaults to semi-auto if unknown. */
export declare function getFixCategory(sc: string): FixInfo;
