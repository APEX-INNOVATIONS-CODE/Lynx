#!/usr/bin/env node
import { Command } from "commander";
import { prescan } from "../src/prescan/index.js";

const program = new Command();

program
  .name("a11y-prescan")
  .description("Scan a project directory for accessibility-relevant signals without a browser")
  .argument("[path]", "Path to the project directory", ".")
  .option("--json", "Output raw JSON (default)")
  .option("--summary", "Output human-readable summary")
  .action(async (projectPath: string, opts: { json?: boolean; summary?: boolean }) => {
    try {
      const result = await prescan(projectPath);

      if (opts.summary) {
        console.log(`\n🔍 Pre-scan: ${projectPath}\n`);
        console.log(`Framework:  ${result.framework}`);
        console.log(`CSS:        ${result.cssStrategy}`);
        console.log(`Files:      ${result.fileCount} source (${result.htmlFiles} HTML, ${result.componentFiles} components)\n`);
        console.log("Signals detected:");

        const signalEntries = Object.entries(result.signals) as [string, unknown][];
        for (const [key, value] of signalEntries) {
          if (key === "lang") {
            const lang = value as { htmlLang: string | null; i18n: boolean };
            console.log(`  lang:       html=${lang.htmlLang ?? "MISSING"}, i18n=${lang.i18n}`);
          } else {
            const files = value as string[];
            if (files.length > 0) {
              console.log(`  ${key.padEnd(14)} ${files.length} file(s): ${files.slice(0, 3).join(", ")}${files.length > 3 ? "..." : ""}`);
            }
          }
        }
        console.log();
      } else {
        console.log(JSON.stringify(result, null, 2));
      }
    } catch (err) {
      console.error("Error:", (err as Error).message);
      process.exit(1);
    }
  });

program.parse();
