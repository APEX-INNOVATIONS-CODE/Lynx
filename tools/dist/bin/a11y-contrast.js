#!/usr/bin/env node
import { Command } from "commander";
import { checkContrast } from "../src/contrast/index.js";
const program = new Command();
program
    .name("a11y-contrast")
    .description("Calculate WCAG contrast ratio between two colors")
    .argument("<foreground>", "Foreground color (hex, rgb, hsl, or named)")
    .argument("<background>", "Background color (hex, rgb, hsl, or named)")
    .option("--size <size>", "Text size: normal or large", "normal")
    .action((fg, bg, opts) => {
    try {
        const result = checkContrast(fg, bg);
        const isLarge = opts.size === "large";
        const aaPass = isLarge ? result.AA.largeText : result.AA.normalText;
        const aaaPass = isLarge ? result.AAA.largeText : result.AAA.normalText;
        // always output JSON to stdout for agent consumption
        console.log(JSON.stringify(result, null, 2));
        // exit code: 0 if AA passes, 1 if not
        if (!aaPass)
            process.exit(1);
    }
    catch (err) {
        console.error("Error:", err.message);
        process.exit(2);
    }
});
program.parse();
//# sourceMappingURL=a11y-contrast.js.map