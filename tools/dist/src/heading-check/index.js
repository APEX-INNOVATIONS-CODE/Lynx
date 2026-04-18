import * as fs from "node:fs";
import * as path from "node:path";
import * as htmlparser2 from "htmlparser2";
function analyzeHeadings(headings) {
    const issues = [];
    if (headings.length === 0)
        return issues;
    // check for missing h1
    if (!headings.some(h => h.level === 1)) {
        issues.push({
            type: "missing-h1",
            message: "No h1 heading found — every page should have exactly one h1",
        });
    }
    // check for multiple h1
    const h1s = headings.filter(h => h.level === 1);
    if (h1s.length > 1) {
        issues.push({
            type: "multiple-h1",
            message: `Found ${h1s.length} h1 headings — a page should typically have one h1`,
            line: h1s[1].line,
        });
    }
    // check for skips
    for (let i = 1; i < headings.length; i++) {
        const prev = headings[i - 1];
        const curr = headings[i];
        if (curr.level > prev.level + 1) {
            issues.push({
                type: "skip",
                from: `h${prev.level}`,
                to: `h${curr.level}`,
                line: curr.line,
                message: `Heading skips from h${prev.level} to h${curr.level} — missing h${prev.level + 1}`,
            });
        }
    }
    return issues;
}
export function checkHeadingsFromHtml(content, source) {
    const headings = [];
    let currentLine = 1;
    let currentHeadingLevel = 0;
    let textBuffer = "";
    const parser = new htmlparser2.Parser({
        onopentag(tagName) {
            const match = tagName.match(/^h([1-6])$/);
            if (match) {
                currentHeadingLevel = parseInt(match[1]);
                textBuffer = "";
            }
        },
        ontext(text) {
            if (currentHeadingLevel > 0) {
                textBuffer += text;
            }
            currentLine += (text.match(/\n/g) || []).length;
        },
        onclosetag(tagName) {
            if (/^h[1-6]$/.test(tagName) && currentHeadingLevel > 0) {
                headings.push({
                    level: currentHeadingLevel,
                    text: textBuffer.trim(),
                    line: currentLine,
                });
                currentHeadingLevel = 0;
                textBuffer = "";
            }
        },
    });
    parser.write(content);
    parser.end();
    const issues = analyzeHeadings(headings);
    const structure = headings.map(h => `${"  ".repeat(h.level - 1)}h${h.level}: ${h.text}`).join("\n");
    return { source, headings, issues, structure };
}
export async function checkHeadingsFromFile(filePath) {
    const absPath = path.resolve(filePath);
    const content = fs.readFileSync(absPath, "utf-8");
    return checkHeadingsFromHtml(content, filePath);
}
export async function checkHeadingsFromUrl(url) {
    // dynamic import to avoid requiring playwright for file-only usage
    const { chromium } = await import("playwright");
    const browser = await chromium.launch({ headless: true });
    try {
        const page = await browser.newPage();
        await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
        const headings = await page.evaluate(() => {
            const hs = [];
            document.querySelectorAll("h1, h2, h3, h4, h5, h6").forEach(el => {
                const level = parseInt(el.tagName[1]);
                hs.push({
                    level,
                    text: (el.textContent ?? "").trim(),
                    selector: el.tagName.toLowerCase() + (el.id ? `#${el.id}` : ""),
                });
            });
            return hs;
        });
        const headingInfos = headings.map(h => ({
            level: h.level,
            text: h.text,
            selector: h.selector,
        }));
        const issues = analyzeHeadings(headingInfos);
        const structure = headingInfos.map(h => `${"  ".repeat(h.level - 1)}h${h.level}: ${h.text}`).join("\n");
        return { source: url, headings: headingInfos, issues, structure };
    }
    finally {
        await browser.close();
    }
}
//# sourceMappingURL=index.js.map