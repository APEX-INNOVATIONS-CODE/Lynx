import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import fg from "fast-glob";
import * as htmlparser2 from "htmlparser2";
let ariaSpec = null;
function loadAriaSpec() {
    if (ariaSpec)
        return ariaSpec;
    const thisDir = path.dirname(fileURLToPath(import.meta.url));
    const dataPath = path.resolve(thisDir, "../../data/wai-aria-1.2.json");
    ariaSpec = JSON.parse(fs.readFileSync(dataPath, "utf-8"));
    return ariaSpec;
}
function getAllValidAttributes(spec) {
    const attrs = new Set(spec.globalAttributes);
    for (const role of Object.values(spec.roles)) {
        for (const attr of role.requiredAttributes)
            attrs.add(attr);
        for (const attr of role.supportedAttributes)
            attrs.add(attr);
    }
    return attrs;
}
function findClosestAttribute(attr, validAttrs) {
    // simple Levenshtein-like suggestion
    const candidates = [...validAttrs].filter(a => a.startsWith("aria-"));
    let best;
    let bestDist = Infinity;
    for (const candidate of candidates) {
        const dist = levenshtein(attr, candidate);
        if (dist < bestDist && dist <= 3) {
            bestDist = dist;
            best = candidate;
        }
    }
    return best;
}
function levenshtein(a, b) {
    const m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++)
        dp[i][0] = i;
    for (let j = 0; j <= n; j++)
        dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        }
    }
    return dp[m][n];
}
function validateFile(filePath, content, spec) {
    const findings = [];
    const validAttrs = getAllValidAttributes(spec);
    let currentLine = 1;
    const parser = new htmlparser2.Parser({
        onopentag(tagName, attribs) {
            const role = attribs.role;
            // Check every aria-* attribute
            for (const [attr, value] of Object.entries(attribs)) {
                if (!attr.startsWith("aria-"))
                    continue;
                // 1. Is the attribute valid in WAI-ARIA 1.2?
                if (!validAttrs.has(attr)) {
                    const suggestion = findClosestAttribute(attr, validAttrs);
                    findings.push({
                        file: filePath,
                        line: currentLine,
                        attribute: attr,
                        message: `${attr} is not a valid WAI-ARIA 1.2 attribute.${suggestion ? ` Did you mean ${suggestion}?` : ""}`,
                        suggestion,
                    });
                    continue;
                }
                // 2. Is the value valid?
                if (spec.validValues[attr]) {
                    const validVals = spec.validValues[attr];
                    if (!validVals.includes(value)) {
                        findings.push({
                            file: filePath,
                            line: currentLine,
                            attribute: `${attr}="${value}"`,
                            message: `Invalid value "${value}" for ${attr}. Valid values: ${validVals.join(", ")}`,
                        });
                    }
                }
            }
            // 3. Check required attributes for role
            if (role && spec.roles[role]) {
                const required = spec.roles[role].requiredAttributes;
                for (const reqAttr of required) {
                    if (!(reqAttr in attribs)) {
                        findings.push({
                            file: filePath,
                            line: currentLine,
                            attribute: `role="${role}"`,
                            role,
                            message: `role="${role}" requires ${reqAttr} attribute`,
                        });
                    }
                }
            }
            // 4. Check for unknown roles
            if (role && !spec.roles[role]) {
                findings.push({
                    file: filePath,
                    line: currentLine,
                    attribute: `role="${role}"`,
                    role,
                    message: `"${role}" is not a valid WAI-ARIA 1.2 role`,
                });
            }
        },
        ontext(text) {
            currentLine += (text.match(/\n/g) || []).length;
        },
    });
    parser.write(content);
    parser.end();
    return findings;
}
export async function ariaValidate(projectPath, extensions = ["html", "htm", "jsx", "tsx", "vue", "svelte"]) {
    const spec = loadAriaSpec();
    const absPath = path.resolve(projectPath);
    const pattern = `**/*.{${extensions.join(",")}}`;
    const files = await fg(pattern, {
        cwd: absPath,
        ignore: ["**/node_modules/**", "**/dist/**", "**/build/**", "**/.next/**", "**/.git/**"],
        absolute: false,
    });
    const allFindings = [];
    for (const relFile of files) {
        const fullPath = path.join(absPath, relFile);
        let content;
        try {
            content = fs.readFileSync(fullPath, "utf-8");
        }
        catch {
            continue;
        }
        allFindings.push(...validateFile(relFile, content, spec));
    }
    return allFindings;
}
//# sourceMappingURL=index.js.map