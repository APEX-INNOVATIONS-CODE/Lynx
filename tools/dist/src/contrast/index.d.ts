import type { ContrastResult } from "../shared/types.js";
/** Parse a color string to RGB [0-255] */
export declare function parseColor(color: string): [number, number, number];
/** Calculate contrast ratio between two colors */
export declare function contrastRatio(fg: string, bg: string): number;
/** Full contrast check with WCAG pass/fail */
export declare function checkContrast(fg: string, bg: string): ContrastResult;
