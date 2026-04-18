import * as fs from "node:fs";
import * as path from "node:path";
import fg from "fast-glob";
/** Patterns to detect in source files */
const FILE_PATTERNS = {
    forms: [/<form[\s>]/i, /<input[\s>]/i, /<select[\s>]/i, /<textarea[\s>]/i],
    auth: [/\/login/i, /\/signup/i, /\/sign-in/i, /\/auth/i, /\/register/i, /session/i, /passport/i],
    media: [/<video[\s>]/i, /<audio[\s>]/i, /youtube\.com/i, /vimeo\.com/i, /player\./i],
    ecommerce: [/\/cart/i, /\/checkout/i, /\/payment/i, /stripe/i, /paypal/i, /addToCart/i, /add-to-cart/i],
    drag: [/draggable/i, /onDrag/i, /ondragstart/i, /react-dnd/i, /sortablejs/i, /dnd-kit/i, /@hello-pangea\/dnd/i],
    carousel: [/swiper/i, /slick/i, /carousel/i, /autoplay/i, /glide\.js/i, /flickity/i],
    captcha: [/recaptcha/i, /hcaptcha/i, /captcha/i, /turnstile/i],
    stickyElements: [/position:\s*sticky/i, /position:\s*fixed/i],
};
/** Patterns for package.json dependency detection */
const FRAMEWORK_DEPS = {
    react: "react",
    "react-dom": "react",
    next: "next",
    vue: "vue",
    nuxt: "nuxt",
    svelte: "svelte",
    "@sveltejs/kit": "sveltekit",
    "@angular/core": "angular",
    astro: "astro",
    gatsby: "gatsby",
};
const CSS_DEPS = {
    tailwindcss: "tailwind",
    "styled-components": "styled-components",
    "@emotion/react": "emotion",
    "sass": "scss",
    "less": "less",
    "@mui/material": "mui",
    "bootstrap": "bootstrap",
};
export async function prescan(projectPath) {
    const absPath = path.resolve(projectPath);
    // detect framework from package.json
    let framework = "plain-html";
    let cssStrategy = "css";
    const pkgPath = path.join(absPath, "package.json");
    if (fs.existsSync(pkgPath)) {
        const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
        const allDeps = { ...pkg.dependencies, ...pkg.devDependencies };
        for (const [dep, name] of Object.entries(FRAMEWORK_DEPS)) {
            if (allDeps[dep]) {
                framework = name;
                break;
            }
        }
        // TypeScript?
        if (allDeps["typescript"]) {
            framework += "-typescript";
        }
        for (const [dep, name] of Object.entries(CSS_DEPS)) {
            if (allDeps[dep]) {
                cssStrategy = name;
                break;
            }
        }
    }
    // find source files
    const sourceExts = "html,htm,jsx,tsx,vue,svelte,astro,php,ejs,hbs,pug";
    const cssExts = "css,scss,less,sass";
    const allSourceFiles = await fg([`**/*.{${sourceExts}}`, `**/*.{${cssExts}}`], {
        cwd: absPath,
        ignore: ["**/node_modules/**", "**/dist/**", "**/build/**", "**/.next/**", "**/vendor/**", "**/.git/**"],
        absolute: false,
    });
    const htmlExts = new Set(["html", "htm"]);
    const componentExts = new Set(["jsx", "tsx", "vue", "svelte", "astro"]);
    let htmlFiles = 0;
    let componentFiles = 0;
    for (const f of allSourceFiles) {
        const ext = f.split(".").pop()?.toLowerCase() ?? "";
        if (htmlExts.has(ext))
            htmlFiles++;
        if (componentExts.has(ext))
            componentFiles++;
    }
    // scan file contents for patterns
    const signals = {
        forms: [],
        auth: [],
        media: [],
        ecommerce: [],
        drag: [],
        carousel: [],
        captcha: [],
        stickyElements: [],
        lang: { htmlLang: null, i18n: false },
    };
    // check for i18n files
    const i18nFiles = await fg(["**/i18n/**", "**/locales/**", "**/translations/**", "**/lang/**", "**/*.i18n.*"], { cwd: absPath, ignore: ["**/node_modules/**", "**/dist/**", "**/.git/**"] });
    signals.lang.i18n = i18nFiles.length > 0;
    // scan each source file
    for (const relFile of allSourceFiles) {
        const filePath = path.join(absPath, relFile);
        let content;
        try {
            content = fs.readFileSync(filePath, "utf-8");
        }
        catch {
            continue;
        }
        // check html lang
        const langMatch = content.match(/<html[^>]*\slang=["']([^"']+)["']/i);
        if (langMatch && !signals.lang.htmlLang) {
            signals.lang.htmlLang = langMatch[1];
        }
        // check each pattern category
        for (const [category, patterns] of Object.entries(FILE_PATTERNS)) {
            const key = category;
            for (const pattern of patterns) {
                if (pattern.test(content)) {
                    const arr = signals[key];
                    if (!arr.includes(relFile)) {
                        arr.push(relFile);
                    }
                    break; // one match per category per file is enough
                }
            }
        }
    }
    return {
        framework,
        cssStrategy,
        signals,
        fileCount: allSourceFiles.length,
        htmlFiles,
        componentFiles,
    };
}
//# sourceMappingURL=index.js.map