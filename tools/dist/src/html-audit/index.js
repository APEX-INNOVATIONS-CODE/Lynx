import * as fs from "node:fs";
import * as path from "node:path";
import fg from "fast-glob";
import * as htmlparser2 from "htmlparser2";
const BAD_ALT_VALUES = new Set([
    "image", "photo", "picture", "img", "icon", "logo",
    "graphic", "banner", "placeholder", "untitled", "screenshot",
]);
function makeFinding(ctx, sc, name, level, severity, fixCategory, rule, message, html) {
    ctx.findings.push({
        sc, name, level, severity, fixCategory, rule, message,
        file: ctx.file, line: ctx.line, html,
    });
}
function auditFile(filePath, content) {
    const ctx = {
        file: filePath,
        line: 1,
        findings: [],
        headings: [],
        hasSkipLink: false,
        hasHtmlLang: false,
        inputsWithLabel: new Set(),
        labelForIds: new Set(),
        currentInputId: null,
    };
    // line-based checks first
    const lines = content.split("\n");
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        ctx.line = i + 1;
        // outline: none without focus-visible
        if (/outline\s*:\s*(none|0)\b/.test(line)) {
            // check if :focus-visible exists nearby (within 5 lines)
            const nearby = lines.slice(Math.max(0, i - 5), i + 6).join("\n");
            if (!/:focus-visible/.test(nearby)) {
                makeFinding(ctx, "2.4.7", "Focus Visible", "AA", "serious", "auto", "outline-none", "outline: none/0 without :focus-visible replacement", line.trim());
            }
        }
        // tabindex > 0
        const tabindexMatch = line.match(/tabindex\s*=\s*["']?(\d+)/);
        if (tabindexMatch && parseInt(tabindexMatch[1]) > 0) {
            makeFinding(ctx, "2.4.3", "Focus Order", "A", "moderate", "auto", "tabindex-positive", `tabindex="${tabindexMatch[1]}" disrupts natural focus order — use tabindex="0" or "-1"`, line.trim());
        }
    }
    // DOM-based checks with parser
    let lastOpenTag = "";
    let lastAttribs = {};
    let textBuffer = "";
    let insideLabel = false;
    let labelForId = "";
    let lastHeadingLevel = 0;
    const parser = new htmlparser2.Parser({
        onopentag(tagName, attribs) {
            lastOpenTag = tagName;
            lastAttribs = attribs;
            textBuffer = "";
            // html lang check
            if (tagName === "html") {
                if (attribs.lang) {
                    ctx.hasHtmlLang = true;
                }
                else {
                    makeFinding(ctx, "3.1.1", "Language of Page", "A", "serious", "auto", "missing-lang", "<html> missing lang attribute");
                }
            }
            // img alt check
            if (tagName === "img") {
                if (!("alt" in attribs)) {
                    makeFinding(ctx, "1.1.1", "Non-text Content", "A", "critical", "semi-auto", "img-missing-alt", "<img> missing alt attribute", `<img src="${attribs.src ?? ""}">`);
                }
                else if (attribs.alt && BAD_ALT_VALUES.has(attribs.alt.toLowerCase().trim())) {
                    makeFinding(ctx, "1.1.1", "Non-text Content", "A", "serious", "semi-auto", "img-bad-alt", `alt="${attribs.alt}" is generic and not descriptive`, `<img alt="${attribs.alt}">`);
                }
            }
            // input without label
            if (tagName === "input" && attribs.type !== "hidden" && attribs.type !== "submit" && attribs.type !== "button") {
                if (attribs.id) {
                    ctx.inputsWithLabel.add(attribs.id);
                }
                if (!attribs["aria-label"] && !attribs["aria-labelledby"] && !insideLabel) {
                    // will be resolved in onclosetag when we match labels
                    if (attribs.placeholder && !attribs.id) {
                        makeFinding(ctx, "3.3.2", "Labels or Instructions", "A", "serious", "semi-auto", "placeholder-as-label", "Input uses placeholder as label without <label> element", `<input placeholder="${attribs.placeholder}">`);
                    }
                }
                // autocomplete check for identity fields
                const identityNames = ["name", "email", "tel", "phone", "address", "city", "zip", "postal",
                    "country", "cc-name", "cc-number", "cc-exp", "cc-type", "username"];
                const inputName = (attribs.name ?? "").toLowerCase();
                const inputId = (attribs.id ?? "").toLowerCase();
                const hasIdentityHint = identityNames.some(n => inputName.includes(n) || inputId.includes(n));
                if (hasIdentityHint && !attribs.autocomplete) {
                    makeFinding(ctx, "1.3.5", "Identify Input Purpose", "AA", "moderate", "auto", "autocomplete-missing", `Input "${attribs.name ?? attribs.id}" appears to be an identity field but lacks autocomplete attribute`, `<input name="${attribs.name ?? ""}" id="${attribs.id ?? ""}">`);
                }
            }
            // label tracking
            if (tagName === "label") {
                insideLabel = true;
                if (attribs.for) {
                    labelForId = attribs.for;
                    ctx.labelForIds.add(attribs.for);
                }
            }
            // heading hierarchy
            const headingMatch = tagName.match(/^h([1-6])$/);
            if (headingMatch) {
                const level = parseInt(headingMatch[1]);
                ctx.headings.push(level);
                if (lastHeadingLevel > 0 && level > lastHeadingLevel + 1) {
                    makeFinding(ctx, "1.3.1", "Info and Relationships", "A", "moderate", "semi-auto", "heading-skip", `Heading hierarchy skips from h${lastHeadingLevel} to h${level}`, `<${tagName}>`);
                }
                lastHeadingLevel = level;
            }
            // div/span as button
            if ((tagName === "div" || tagName === "span") &&
                (attribs.onclick || attribs["@click"] || attribs["v-on:click"]) &&
                attribs.role !== "button" && attribs.role !== "link") {
                makeFinding(ctx, "4.1.2", "Name, Role, Value", "A", "critical", "semi-auto", "div-as-button", `<${tagName} onclick> without role="button" — use <button> instead`, `<${tagName} onclick="...">`);
            }
            // skip link detection
            if (tagName === "a" && attribs.href?.startsWith("#") &&
                (attribs.class?.includes("skip") || attribs.href === "#main-content" || attribs.href === "#main" || attribs.href === "#content")) {
                ctx.hasSkipLink = true;
            }
        },
        ontext(text) {
            textBuffer += text;
        },
        onclosetag(tagName) {
            // empty button check
            if (tagName === "button" && !textBuffer.trim() && !lastAttribs["aria-label"] && !lastAttribs["aria-labelledby"]) {
                makeFinding(ctx, "4.1.2", "Name, Role, Value", "A", "critical", "semi-auto", "empty-button", "<button> has no text content or aria-label", "<button></button>");
            }
            // empty link check
            if (tagName === "a" && !textBuffer.trim() && !lastAttribs["aria-label"] && !lastAttribs["aria-labelledby"]) {
                // allow if it contains an img (common pattern)
                makeFinding(ctx, "2.4.4", "Link Purpose (In Context)", "A", "serious", "semi-auto", "empty-link", "<a> has no text content or aria-label", `<a href="${lastAttribs.href ?? ""}"></a>`);
            }
            if (tagName === "label") {
                insideLabel = false;
                labelForId = "";
            }
            textBuffer = "";
        },
    });
    parser.write(content);
    parser.end();
    // post-parse: check for inputs without labels
    for (const inputId of ctx.inputsWithLabel) {
        if (!ctx.labelForIds.has(inputId)) {
            // This input has an ID but no label[for] pointing to it
            // Only flag if not already caught by placeholder-as-label
            const alreadyCaught = ctx.findings.some(f => f.rule === "placeholder-as-label" || f.rule === "input-missing-label");
            if (!alreadyCaught) {
                makeFinding(ctx, "3.3.2", "Labels or Instructions", "A", "serious", "semi-auto", "input-missing-label", `Input#${inputId} has no associated <label for="${inputId}">`, `<input id="${inputId}">`);
            }
        }
    }
    return ctx.findings;
}
export async function htmlAudit(projectPath, extensions = ["html", "htm", "jsx", "tsx", "vue", "svelte"]) {
    const absPath = path.resolve(projectPath);
    const pattern = `**/*.{${extensions.join(",")}}`;
    const files = await fg(pattern, {
        cwd: absPath,
        ignore: ["**/node_modules/**", "**/dist/**", "**/build/**", "**/.next/**", "**/.git/**"],
        absolute: false,
    });
    const allFindings = [];
    for (const relFile of files) {
        const filePath = path.join(absPath, relFile);
        let content;
        try {
            content = fs.readFileSync(filePath, "utf-8");
        }
        catch {
            continue;
        }
        const findings = auditFile(relFile, content);
        allFindings.push(...findings);
    }
    // sort by severity
    const severityOrder = { critical: 0, serious: 1, moderate: 2, minor: 3 };
    allFindings.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);
    return allFindings;
}
//# sourceMappingURL=index.js.map