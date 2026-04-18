#!/usr/bin/env node
import * as fs from "node:fs";
import { Command } from "commander";
import { generateReport } from "../src/report/index.js";
import type { ReportInput } from "../src/shared/types.js";

function readJson(filePath: string): unknown {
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
  .action((opts: {
    before: string;
    after?: string;
    fixes?: string;
    enhancements?: string;
    manual?: string;
    profile?: string;
    output?: string;
  }) => {
    try {
      const input: ReportInput = {
        before: readJson(opts.before) as ReportInput["before"],
      };

      if (opts.after) input.after = readJson(opts.after) as ReportInput["after"];
      if (opts.fixes) input.fixes = readJson(opts.fixes) as ReportInput["fixes"];
      if (opts.enhancements) input.enhancements = readJson(opts.enhancements) as ReportInput["enhancements"];
      if (opts.manual) input.manualResiduals = readJson(opts.manual) as ReportInput["manualResiduals"];
      if (opts.profile) input.profile = readJson(opts.profile) as ReportInput["profile"];

      const report = generateReport(input);

      if (opts.output) {
        fs.writeFileSync(opts.output, report, "utf-8");
        console.log(`Report written to ${opts.output}`);
      } else {
        console.log(report);
      }
    } catch (err) {
      console.error("Error:", (err as Error).message);
      process.exit(2);
    }
  });

program.parse();
