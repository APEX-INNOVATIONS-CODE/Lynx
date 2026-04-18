#!/usr/bin/env node
import { Command } from "commander";
import { checkHeadingsFromFile, checkHeadingsFromUrl } from "../src/heading-check/index.js";
const program = new Command();
program
    .name("a11y-heading-check")
    .description("Analyze heading hierarchy for WCAG 1.3.1 compliance")
    .argument("<source>", "File path or URL to analyze")
    .option("--tree", "Output heading tree instead of JSON")
    .action(async (source, opts) => {
    try {
        const isUrl = source.startsWith("http://") || source.startsWith("https://");
        const result = isUrl
            ? await checkHeadingsFromUrl(source)
            : await checkHeadingsFromFile(source);
        if (opts.tree) {
            console.log(`\nHeading structure: ${source}\n`);
            if (result.structure) {
                console.log(result.structure);
            }
            else {
                console.log("  (no headings found)");
            }
            if (result.issues.length > 0) {
                console.log(`\nIssues (${result.issues.length}):`);
                for (const issue of result.issues) {
                    console.log(`  - ${issue.message}${issue.line ? ` (line ${issue.line})` : ""}`);
                }
            }
            else {
                console.log("\nNo heading issues found.");
            }
            console.log();
        }
        else {
            console.log(JSON.stringify(result, null, 2));
        }
        if (result.issues.length > 0)
            process.exit(1);
    }
    catch (err) {
        console.error("Error:", err.message);
        process.exit(2);
    }
});
program.parse();
//# sourceMappingURL=a11y-heading-check.js.map