import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import { getScForAxeRule } from "../shared/sc-mapping.js";
import { getFixCategory } from "../shared/fix-categories.js";
function mapImpactToSeverity(impact) {
    switch (impact) {
        case "critical": return "critical";
        case "serious": return "serious";
        case "moderate": return "moderate";
        default: return "minor";
    }
}
function mapViolations(violations) {
    const findings = [];
    for (const v of violations) {
        const scList = getScForAxeRule(v.id);
        const sc = scList[0]?.sc ?? "unknown";
        const name = scList[0]?.name ?? v.id;
        const level = scList[0]?.level ?? "A";
        const fixInfo = getFixCategory(sc);
        for (const node of v.nodes) {
            findings.push({
                sc,
                name,
                level,
                severity: mapImpactToSeverity(v.impact),
                fixCategory: fixInfo.category,
                rule: v.id,
                message: v.description,
                selector: node.target.join(" "),
                html: node.html,
            });
        }
    }
    return findings;
}
function summarize(findings) {
    return {
        critical: findings.filter(f => f.severity === "critical").length,
        serious: findings.filter(f => f.severity === "serious").length,
        moderate: findings.filter(f => f.severity === "moderate").length,
        minor: findings.filter(f => f.severity === "minor").length,
    };
}
export async function scan(url, options = {}) {
    const browser = await chromium.launch({ headless: true });
    try {
        const page = await browser.newPage();
        await page.goto(url, {
            waitUntil: "domcontentloaded",
            timeout: options.timeout ?? 30000,
        });
        let builder = new AxeBuilder({ page });
        const tags = options.tags ?? ["wcag2a", "wcag2aa", "wcag22aa"];
        builder = builder.withTags(tags);
        if (options.include) {
            for (const sel of options.include) {
                builder = builder.include(sel);
            }
        }
        if (options.exclude) {
            for (const sel of options.exclude) {
                builder = builder.exclude(sel);
            }
        }
        const results = await builder.analyze();
        const violations = mapViolations(results.violations);
        const incomplete = mapViolations(results.incomplete);
        return {
            url,
            timestamp: new Date().toISOString(),
            violations,
            incomplete,
            summary: summarize(violations),
        };
    }
    finally {
        await browser.close();
    }
}
export async function scanMultiple(urls, options = {}) {
    const results = [];
    for (const url of urls) {
        results.push(await scan(url, options));
    }
    return results;
}
//# sourceMappingURL=index.js.map