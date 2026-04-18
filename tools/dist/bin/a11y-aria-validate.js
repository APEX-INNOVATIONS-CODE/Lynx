#!/usr/bin/env node
import { Command } from "commander";
import { ariaValidate } from "../src/aria-validate/index.js";
const program = new Command();
program
    .name("a11y-aria-validate")
    .description("Validate ARIA attributes against WAI-ARIA 1.2 spec — catches hallucinated attributes")
    .argument("[path]", "Path to the project directory", ".")
    .option("--ext <extensions>", "File extensions to scan (comma-separated)", "html,htm,jsx,tsx,vue,svelte")
    .action(async (projectPath, opts) => {
    try {
        const extensions = opts.ext.split(",");
        const findings = await ariaValidate(projectPath, extensions);
        console.log(JSON.stringify({ findings, total: findings.length }, null, 2));
        if (findings.length > 0)
            process.exit(1);
    }
    catch (err) {
        console.error("Error:", err.message);
        process.exit(2);
    }
});
program.parse();
//# sourceMappingURL=a11y-aria-validate.js.map