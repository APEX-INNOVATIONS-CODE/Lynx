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
export const axeToSc: Record<string, ScMapping[]> = {
  "area-alt": [{ sc: "1.1.1", name: "Non-text Content", level: "A", guideline: "GL-1.1" }],
  "image-alt": [{ sc: "1.1.1", name: "Non-text Content", level: "A", guideline: "GL-1.1" }],
  "input-image-alt": [{ sc: "1.1.1", name: "Non-text Content", level: "A", guideline: "GL-1.1" }],
  "object-alt": [{ sc: "1.1.1", name: "Non-text Content", level: "A", guideline: "GL-1.1" }],
  "role-img-alt": [{ sc: "1.1.1", name: "Non-text Content", level: "A", guideline: "GL-1.1" }],
  "svg-img-alt": [{ sc: "1.1.1", name: "Non-text Content", level: "A", guideline: "GL-1.1" }],
  "video-caption": [{ sc: "1.2.2", name: "Captions (Prerecorded)", level: "A", guideline: "GL-1.2" }],
  "aria-allowed-attr": [{ sc: "1.3.1", name: "Info and Relationships", level: "A", guideline: "GL-1.3" }],
  "aria-required-children": [{ sc: "1.3.1", name: "Info and Relationships", level: "A", guideline: "GL-1.3" }],
  "aria-required-parent": [{ sc: "1.3.1", name: "Info and Relationships", level: "A", guideline: "GL-1.3" }],
  "definition-list": [{ sc: "1.3.1", name: "Info and Relationships", level: "A", guideline: "GL-1.3" }],
  "dlitem": [{ sc: "1.3.1", name: "Info and Relationships", level: "A", guideline: "GL-1.3" }],
  "list": [{ sc: "1.3.1", name: "Info and Relationships", level: "A", guideline: "GL-1.3" }],
  "listitem": [{ sc: "1.3.1", name: "Info and Relationships", level: "A", guideline: "GL-1.3" }],
  "td-headers-attr": [{ sc: "1.3.1", name: "Info and Relationships", level: "A", guideline: "GL-1.3" }],
  "th-has-data-cells": [{ sc: "1.3.1", name: "Info and Relationships", level: "A", guideline: "GL-1.3" }],
  "autocomplete-valid": [{ sc: "1.3.5", name: "Identify Input Purpose", level: "AA", guideline: "GL-1.3" }],
  "color-contrast": [{ sc: "1.4.3", name: "Contrast (Minimum)", level: "AA", guideline: "GL-1.4" }],
  "color-contrast-enhanced": [{ sc: "1.4.6", name: "Contrast (Enhanced)", level: "AAA", guideline: "GL-1.4" }],
  "meta-viewport-large": [{ sc: "1.4.4", name: "Resize Text", level: "AA", guideline: "GL-1.4" }],
  "meta-viewport": [{ sc: "1.4.4", name: "Resize Text", level: "AA", guideline: "GL-1.4" }],
  "link-in-text-block": [{ sc: "1.4.1", name: "Use of Color", level: "A", guideline: "GL-1.4" }],
  "bypass": [{ sc: "2.4.1", name: "Bypass Blocks", level: "A", guideline: "GL-2.4" }],
  "page-has-heading-one": [{ sc: "2.4.1", name: "Bypass Blocks", level: "A", guideline: "GL-2.4" }],
  "document-title": [{ sc: "2.4.2", name: "Page Titled", level: "A", guideline: "GL-2.4" }],
  "heading-order": [{ sc: "1.3.1", name: "Info and Relationships", level: "A", guideline: "GL-1.3" }],
  "tabindex": [{ sc: "2.4.3", name: "Focus Order", level: "A", guideline: "GL-2.4" }],
  "link-name": [{ sc: "2.4.4", name: "Link Purpose (In Context)", level: "A", guideline: "GL-2.4" }],
  "frame-title": [{ sc: "2.4.1", name: "Bypass Blocks", level: "A", guideline: "GL-2.4" }],
  "target-size": [{ sc: "2.5.8", name: "Target Size (Minimum)", level: "AA", guideline: "GL-2.5" }],
  "html-has-lang": [{ sc: "3.1.1", name: "Language of Page", level: "A", guideline: "GL-3.1" }],
  "html-lang-valid": [{ sc: "3.1.1", name: "Language of Page", level: "A", guideline: "GL-3.1" }],
  "valid-lang": [{ sc: "3.1.2", name: "Language of Parts", level: "AA", guideline: "GL-3.1" }],
  "label": [{ sc: "3.3.2", name: "Labels or Instructions", level: "A", guideline: "GL-3.3" }],
  "select-name": [{ sc: "3.3.2", name: "Labels or Instructions", level: "A", guideline: "GL-3.3" }],
  "aria-input-field-name": [{ sc: "4.1.2", name: "Name, Role, Value", level: "A", guideline: "GL-4.1" }],
  "aria-toggle-field-name": [{ sc: "4.1.2", name: "Name, Role, Value", level: "A", guideline: "GL-4.1" }],
  "button-name": [{ sc: "4.1.2", name: "Name, Role, Value", level: "A", guideline: "GL-4.1" }],
  "aria-command-name": [{ sc: "4.1.2", name: "Name, Role, Value", level: "A", guideline: "GL-4.1" }],
  "aria-meter-name": [{ sc: "4.1.2", name: "Name, Role, Value", level: "A", guideline: "GL-4.1" }],
  "aria-progressbar-name": [{ sc: "4.1.2", name: "Name, Role, Value", level: "A", guideline: "GL-4.1" }],
  "aria-tooltip-name": [{ sc: "4.1.2", name: "Name, Role, Value", level: "A", guideline: "GL-4.1" }],
  "aria-treeitem-name": [{ sc: "4.1.2", name: "Name, Role, Value", level: "A", guideline: "GL-4.1" }],
  "input-button-name": [{ sc: "4.1.2", name: "Name, Role, Value", level: "A", guideline: "GL-4.1" }],
  "aria-allowed-role": [{ sc: "4.1.2", name: "Name, Role, Value", level: "A", guideline: "GL-4.1" }],
  "aria-hidden-body": [{ sc: "4.1.2", name: "Name, Role, Value", level: "A", guideline: "GL-4.1" }],
  "aria-hidden-focus": [{ sc: "4.1.2", name: "Name, Role, Value", level: "A", guideline: "GL-4.1" }],
  "aria-required-attr": [{ sc: "4.1.2", name: "Name, Role, Value", level: "A", guideline: "GL-4.1" }],
  "aria-roles": [{ sc: "4.1.2", name: "Name, Role, Value", level: "A", guideline: "GL-4.1" }],
  "aria-valid-attr": [{ sc: "4.1.2", name: "Name, Role, Value", level: "A", guideline: "GL-4.1" }],
  "aria-valid-attr-value": [{ sc: "4.1.2", name: "Name, Role, Value", level: "A", guideline: "GL-4.1" }],
  "duplicate-id-aria": [{ sc: "4.1.2", name: "Name, Role, Value", level: "A", guideline: "GL-4.1" }],
};

/** Look up SC info for an axe-core rule */
export function getScForAxeRule(ruleId: string): ScMapping[] {
  return axeToSc[ruleId] ?? [];
}
