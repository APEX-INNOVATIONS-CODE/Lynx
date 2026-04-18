#!/usr/bin/env node
import { Command } from "commander";
import { scan, scanMultiple } from "../src/scanner/index.js";
const program = new Command();
program
    .name("a11y-scan")
    .description("Run axe-core accessibility scan on URLs using Playwright")
    .argument("<urls...>", "One or more URLs to scan")
    .option("--tags <tags>", "WCAG tags to check (comma-separated)", "wcag2a,wcag2aa,wcag22aa")
    .option("--include <selectors>", "CSS selectors to include (comma-separated)")
    .option("--exclude <selectors>", "CSS selectors to exclude (comma-separated)")
    .option("--timeout <ms>", "Page load timeout in ms", "30000")
    .action(async (urls, opts) => {
    try {
        const options = {
            tags: opts.tags.split(","),
            include: opts.include?.split(","),
            exclude: opts.exclude?.split(","),
            timeout: parseInt(opts.timeout),
        };
        if (urls.length === 1) {
            const result = await scan(urls[0], options);
            console.log(JSON.stringify(result, null, 2));
            if (result.summary.critical > 0 || result.summary.serious > 0) {
                process.exit(1);
            }
        }
        else {
            const results = await scanMultiple(urls, options);
            console.log(JSON.stringify(results, null, 2));
            const hasIssues = results.some(r => r.summary.critical > 0 || r.summary.serious > 0);
            if (hasIssues)
                process.exit(1);
        }
    }
    catch (err) {
        console.error("Error:", err.message);
        process.exit(2);
    }
});
program.parse();
//# sourceMappingURL=a11y-scan.js.map