/** Parse a color string to RGB [0-255] */
export function parseColor(color) {
    color = color.trim().toLowerCase();
    // named colors (subset of most common)
    const named = {
        white: "#ffffff", black: "#000000", red: "#ff0000", green: "#008000",
        blue: "#0000ff", yellow: "#ffff00", gray: "#808080", grey: "#808080",
        orange: "#ffa500", purple: "#800080", navy: "#000080", teal: "#008080",
        silver: "#c0c0c0", maroon: "#800000", lime: "#00ff00", aqua: "#00ffff",
        fuchsia: "#ff00ff", olive: "#808000",
    };
    if (named[color])
        color = named[color];
    // hex: #rgb, #rrggbb
    if (color.startsWith("#")) {
        const hex = color.slice(1);
        if (hex.length === 3) {
            return [
                parseInt(hex[0] + hex[0], 16),
                parseInt(hex[1] + hex[1], 16),
                parseInt(hex[2] + hex[2], 16),
            ];
        }
        if (hex.length === 6 || hex.length === 8) {
            return [
                parseInt(hex.slice(0, 2), 16),
                parseInt(hex.slice(2, 4), 16),
                parseInt(hex.slice(4, 6), 16),
            ];
        }
    }
    // rgb(r, g, b) or rgba(r, g, b, a)
    const rgbMatch = color.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
    if (rgbMatch) {
        return [parseInt(rgbMatch[1]), parseInt(rgbMatch[2]), parseInt(rgbMatch[3])];
    }
    // hsl(h, s%, l%) or hsla(h, s%, l%, a)
    const hslMatch = color.match(/hsla?\(\s*([\d.]+)\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%/);
    if (hslMatch) {
        return hslToRgb(parseFloat(hslMatch[1]), parseFloat(hslMatch[2]), parseFloat(hslMatch[3]));
    }
    throw new Error(`Cannot parse color: ${color}`);
}
function hslToRgb(h, s, l) {
    s /= 100;
    l /= 100;
    const a = s * Math.min(l, 1 - l);
    const f = (n) => {
        const k = (n + h / 30) % 12;
        return l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    };
    return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
}
/** Calculate relative luminance per WCAG 2.x */
function relativeLuminance(r, g, b) {
    const [rs, gs, bs] = [r, g, b].map((c) => {
        const s = c / 255;
        return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}
/** Calculate contrast ratio between two colors */
export function contrastRatio(fg, bg) {
    const [r1, g1, b1] = parseColor(fg);
    const [r2, g2, b2] = parseColor(bg);
    const l1 = relativeLuminance(r1, g1, b1);
    const l2 = relativeLuminance(r2, g2, b2);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
}
/** Full contrast check with WCAG pass/fail */
export function checkContrast(fg, bg) {
    const ratio = contrastRatio(fg, bg);
    const rounded = Math.round(ratio * 100) / 100;
    return {
        foreground: fg,
        background: bg,
        ratio: rounded,
        AA: {
            normalText: ratio >= 4.5,
            largeText: ratio >= 3,
            nonText: ratio >= 3,
        },
        AAA: {
            normalText: ratio >= 7,
            largeText: ratio >= 4.5,
        },
    };
}
//# sourceMappingURL=index.js.map