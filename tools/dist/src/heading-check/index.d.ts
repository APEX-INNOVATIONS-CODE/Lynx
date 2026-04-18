import type { HeadingResult } from "../shared/types.js";
export declare function checkHeadingsFromHtml(content: string, source: string): HeadingResult;
export declare function checkHeadingsFromFile(filePath: string): Promise<HeadingResult>;
export declare function checkHeadingsFromUrl(url: string): Promise<HeadingResult>;
