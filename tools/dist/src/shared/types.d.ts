/**
 * Shared types for all CLI tools.
 */
export interface Finding {
    sc: string;
    name: string;
    level: "A" | "AA" | "AAA";
    severity: "critical" | "serious" | "moderate" | "minor";
    fixCategory: "auto" | "semi-auto" | "manual";
    rule: string;
    message: string;
    file?: string;
    line?: number;
    selector?: string;
    html?: string;
}
export interface ScanResult {
    url: string;
    timestamp: string;
    violations: Finding[];
    incomplete: Finding[];
    summary: {
        critical: number;
        serious: number;
        moderate: number;
        minor: number;
    };
}
export interface PrescanResult {
    framework: string;
    cssStrategy: string;
    signals: {
        forms: string[];
        auth: string[];
        media: string[];
        ecommerce: string[];
        drag: string[];
        carousel: string[];
        captcha: string[];
        stickyElements: string[];
        lang: {
            htmlLang: string | null;
            i18n: boolean;
        };
    };
    fileCount: number;
    htmlFiles: number;
    componentFiles: number;
}
export interface ContrastResult {
    foreground: string;
    background: string;
    ratio: number;
    AA: {
        normalText: boolean;
        largeText: boolean;
        nonText: boolean;
    };
    AAA: {
        normalText: boolean;
        largeText: boolean;
    };
}
export interface HeadingInfo {
    level: number;
    text: string;
    line?: number;
    selector?: string;
}
export interface HeadingIssue {
    type: "skip" | "order" | "missing-h1" | "multiple-h1";
    from?: string;
    to?: string;
    line?: number;
    message: string;
}
export interface HeadingResult {
    source: string;
    headings: HeadingInfo[];
    issues: HeadingIssue[];
    structure: string;
}
export interface ReportInput {
    profile?: Record<string, unknown>;
    before: ScanResult;
    after?: ScanResult;
    fixes?: Array<{
        sc: string;
        description: string;
        category: string;
    }>;
    enhancements?: Array<{
        sc: string;
        description: string;
        reason: string;
    }>;
    manualResiduals?: Array<{
        sc: string;
        issue: string;
        action: string;
    }>;
}
