/**
 * Maps axe-core rule IDs to WCAG 2.2 Success Criteria.
 * Source: references/axe-core-mapping.md (verified against axe-core docs)
 */
export interface ScMapping {
    sc: string;
    name: string;
    level: "A" | "AA" | "AAA";
    guideline: string;
}
/** axe-core rule ID → WCAG SC(s) */
export declare const axeToSc: Record<string, ScMapping[]>;
/** Look up SC info for an axe-core rule */
export declare function getScForAxeRule(ruleId: string): ScMapping[];
