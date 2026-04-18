#!/usr/bin/env node
/**
 * sync-agents.js — Single Source of Truth enforcement
 *
 * AGENTS.md is the canonical instruction file.
 * CLAUDE.md, .cursorrules, and COPILOT-INSTRUCTIONS.md are derived copies
 * that different AI agents read by convention.
 *
 * Usage:
 *   node scripts/sync-agents.js          # Sync copies from AGENTS.md
 *   node scripts/sync-agents.js --check  # CI mode: exit 1 if out of sync
 */

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");

const SOURCE = "AGENTS.md";
const COPIES = ["CLAUDE.md", ".cursorrules", "COPILOT-INSTRUCTIONS.md"];

const checkMode = process.argv.includes("--check");
const sourceContent = readFileSync(resolve(root, SOURCE), "utf-8");

let allSynced = true;

for (const copy of COPIES) {
  const copyPath = resolve(root, copy);
  if (!existsSync(copyPath)) {
    if (checkMode) {
      console.error(`MISSING: ${copy} does not exist (expected copy of ${SOURCE})`);
      allSynced = false;
    } else {
      writeFileSync(copyPath, sourceContent, "utf-8");
      console.log(`CREATED: ${copy}`);
    }
    continue;
  }

  const copyContent = readFileSync(copyPath, "utf-8");
  if (copyContent !== sourceContent) {
    if (checkMode) {
      console.error(`OUT OF SYNC: ${copy} differs from ${SOURCE}`);
      allSynced = false;
    } else {
      writeFileSync(copyPath, sourceContent, "utf-8");
      console.log(`SYNCED: ${copy} ← ${SOURCE}`);
    }
  } else {
    console.log(`OK: ${copy} is in sync`);
  }
}

if (checkMode && !allSynced) {
  console.error(`\nFix: run "node scripts/sync-agents.js" and commit the updated files.`);
  process.exit(1);
}
