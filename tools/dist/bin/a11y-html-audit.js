#!/usr/bin/env node
import { Command } from "commander";
import { htmlAudit } from "../src/html-audit/index.js";
const program = new Command();
program
    .name("a11y-html-audit")
    .description("Static HTML accessibility linter — finds common WCAG violations without a browser")
    .argument("[path]", "Path to the project directory", ".")
    .option("--ext <extensions>", "File extensions to scan (comma-separated)", "html,htm,jsx,tsx,vue,svelte")
    .option("--summary", "Output summary instead of full JSON")
    .action(async (projectPath, opts) => {
    try {
        const extensions = opts.ext.split(",");
        const findings = await htmlAudit(projectPath, extensions);
        if (opts.summary) {
            const critical = findings.filter(f => f.severity === "critical").length;
            const serious = findings.filter(f => f.severity === "serious").length;
            const moderate = findings.filter(f => f.severity === "moderate").length;
            const minor = findings.filter(f => f.severity === "minor").length;
            console.log(`\nStatic HTML Audit: ${projectPath}\n`);
            console.log(`Findings: ${findings.length} total`);
            console.log(`  Critical: ${critical}`);
            console.log(`  Serious:  ${serious}`);
            console.log(`  Moderate: ${moderate}`);
            console.log(`  Minor:    ${minor}\n`);
            // group by rule
            const byRule = new Map();
            for (const f of findings) {
                byRule.set(f.rule, (byRule.get(f.rule) ?? 0) + 1);
            }
            console.log("By rule:");
            for (const [rule, count] of [...byRule.entries()].sort((a, b) => b[1] - a[1])) {
                console.log(`  ${rule.padEnd(25)} ${count}`);
            }
            console.log();
        }
        else {
            const output = {
                findings,
                summary: {
                    critical: findings.filter(f => f.severity === "critical").length,
                    serious: findings.filter(f => f.severity === "serious").length,
                    moderate: findings.filter(f => f.severity === "moderate").length,
                    minor: findings.filter(f => f.severity === "minor").length,
                },
            };
            console.log(JSON.stringify(output, null, 2));
        }
        const hasCritical = findings.some(f => f.severity === "critical" || f.severity === "serious");
        if (hasCritical)
            process.exit(1);
    }
    catch (err) {
        console.error("Error:", err.message);
        process.exit(2);
    }
});
program.parse();
//# sourceMappingURL=a11y-html-audit.js.map