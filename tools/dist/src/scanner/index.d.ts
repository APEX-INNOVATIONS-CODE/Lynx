import type { ScanResult } from "../shared/types.js";
export interface ScanOptions {
    tags?: string[];
    include?: string[];
    exclude?: string[];
    timeout?: number;
}
export declare function scan(url: string, options?: ScanOptions): Promise<ScanResult>;
export declare function scanMultiple(urls: string[], options?: ScanOptions): Promise<ScanResult[]>;
