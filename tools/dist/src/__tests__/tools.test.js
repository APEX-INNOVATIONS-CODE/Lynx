import { describe, it, expect } from "vitest";
import { parseColor, contrastRatio, checkContrast } from "../contrast/index.js";
import { checkHeadingsFromHtml } from "../heading-check/index.js";
import { getScForAxeRule } from "../shared/sc-mapping.js";
import { getFixCategory } from "../shared/fix-categories.js";
describe("a11y-contrast", () => {
    it("parses hex colors", () => {
        expect(parseColor("#ffffff")).toEqual([255, 255, 255]);
        expect(parseColor("#000000")).toEqual([0, 0, 0]);
        expect(parseColor("#333")).toEqual([51, 51, 51]);
    });
    it("parses rgb() colors", () => {
        expect(parseColor("rgb(128, 64, 32)")).toEqual([128, 64, 32]);
    });
    it("parses named colors", () => {
        expect(parseColor("white")).toEqual([255, 255, 255]);
        expect(parseColor("black")).toEqual([0, 0, 0]);
    });
    it("calculates correct contrast ratio for black/white", () => {
        const ratio = contrastRatio("#000000", "#ffffff");
        expect(ratio).toBeCloseTo(21, 0);
    });
    it("calculates correct contrast ratio for #333/#fff", () => {
        const ratio = contrastRatio("#333333", "#ffffff");
        expect(ratio).toBeCloseTo(12.63, 1);
    });
    it("returns correct AA/AAA pass/fail", () => {
        const result = checkContrast("#767676", "#ffffff");
        // #767676 on #fff ≈ 4.54:1 — passes AA normal
        expect(result.ratio).toBeGreaterThan(4.5);
        expect(result.AA.normalText).toBe(true);
        expect(result.AA.largeText).toBe(true);
        expect(result.AAA.normalText).toBe(false); // needs 7:1
    });
    it("fails AA for low contrast", () => {
        const result = checkContrast("#999999", "#ffffff");
        // #999 on #fff ≈ 2.85:1 — fails AA normal
        expect(result.AA.normalText).toBe(false);
        expect(result.AA.largeText).toBe(false); // needs 3:1
    });
});
describe("a11y-heading-check", () => {
    it("detects missing h1", () => {
        const result = checkHeadingsFromHtml("<html><body><h2>Sub</h2></body></html>", "test");
        expect(result.issues.some(i => i.type === "missing-h1")).toBe(true);
    });
    it("detects heading skip", () => {
        const result = checkHeadingsFromHtml("<html><body><h1>Title</h1><h3>Skip</h3></body></html>", "test");
        expect(result.issues.some(i => i.type === "skip")).toBe(true);
    });
    it("passes clean hierarchy", () => {
        const html = "<html><body><h1>T</h1><h2>A</h2><h3>B</h3><h2>C</h2></body></html>";
        const result = checkHeadingsFromHtml(html, "test");
        expect(result.issues).toHaveLength(0);
        expect(result.headings).toHaveLength(4);
    });
    it("detects multiple h1", () => {
        const html = "<html><body><h1>One</h1><h1>Two</h1></body></html>";
        const result = checkHeadingsFromHtml(html, "test");
        expect(result.issues.some(i => i.type === "multiple-h1")).toBe(true);
    });
});
describe("shared/sc-mapping", () => {
    it("maps known axe rules to SC", () => {
        const result = getScForAxeRule("color-contrast");
        expect(result).toHaveLength(1);
        expect(result[0].sc).toBe("1.4.3");
        expect(result[0].level).toBe("AA");
    });
    it("returns empty for unknown rules", () => {
        expect(getScForAxeRule("nonexistent-rule")).toHaveLength(0);
    });
    it("maps button-name to 4.1.2", () => {
        const result = getScForAxeRule("button-name");
        expect(result[0].sc).toBe("4.1.2");
    });
});
describe("shared/fix-categories", () => {
    it("returns auto for deterministic fixes", () => {
        expect(getFixCategory("3.1.1").category).toBe("auto");
        expect(getFixCategory("2.4.7").category).toBe("auto");
    });
    it("returns semi-auto for content-dependent fixes", () => {
        expect(getFixCategory("1.1.1").category).toBe("semi-auto");
    });
    it("returns manual for human-only fixes", () => {
        expect(getFixCategory("1.2.2").category).toBe("manual");
    });
    it("defaults to semi-auto for unknown SC", () => {
        expect(getFixCategory("99.99.99").category).toBe("semi-auto");
    });
});
//# sourceMappingURL=tools.test.js.map