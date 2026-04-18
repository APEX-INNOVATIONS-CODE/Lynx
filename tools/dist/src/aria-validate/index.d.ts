export interface AriaFinding {
    file: string;
    line: number;
    attribute: string;
    role?: string;
    message: string;
    suggestion?: string;
}
export declare function ariaValidate(projectPath: string, extensions?: string[]): Promise<AriaFinding[]>;
