#!/usr/bin/env node
import * as fs from "node:fs";
import { Command } from "commander";
import { generateReport } from "../src/report/index.js";
function readJson(filePath) {
    return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}
const program = new Command();
program
    .name("a11y-report")
    .description("Generate a Markdown accessibility report from scan results")
    .requiredOption("--before <file>", "Path to before-scan JSON (ScanResult)")
    .option("--after <file>", "Path to after-scan JSON (ScanResult)")
    .option("--fixes <file>", "Path to fixes JSON")
    .option("--enhancements <file>", "Path to enhancements JSON")
    .option("--manual <file>", "Path to manual residuals JSON")
    .option("--profile <file>", "Path to site profile JSON")
    .option("-o, --output <file>", "Write report to file instead of stdout")
    .action((opts) => {
    try {
        const input = {
            before: readJson(opts.before),
        };
        if (opts.after)
            input.after = readJson(opts.after);
        if (opts.fixes)
            input.fixes = readJson(opts.fixes);
        if (opts.enhancements)
            input.enhancements = readJson(opts.enhancements);
        if (opts.manual)
            input.manualResiduals = readJson(opts.manual);
        if (opts.profile)
            input.profile = readJson(opts.profile);
        const report = generateReport(input);
        if (opts.output) {
            fs.writeFileSync(opts.output, report, "utf-8");
            console.log(`Report written to ${opts.output}`);
        }
        else {
            console.log(report);
        }
    }
    catch (err) {
        console.error("Error:", err.message);
        process.exit(2);
    }
});
program.parse();
//# sourceMappingURL=a11y-report.js.map