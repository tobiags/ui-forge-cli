export interface AuditIssue {
    severity: 'error' | 'warning' | 'info';
    title: string;
    description: string;
    file: string;
    line?: number;
    suggestion?: string;
    wcagCriteria?: string;
}
export interface AuditResult {
    passed: boolean;
    score: number;
    issues: AuditIssue[];
    checkedAt: string;
    filesChecked: number;
}
export interface AuditOptions {
    fix?: boolean;
    wcagLevel?: 'A' | 'AA' | 'AAA';
    exclude?: string[];
}
export declare class AuditTool {
    static runAudit(projectPath: string, options?: AuditOptions): Promise<AuditResult>;
    private static findTsxFiles;
    private static auditFile;
    private static calculateScore;
    static generateReport(projectPath: string, outputFormat: 'text' | 'json' | 'html'): Promise<string>;
    private static generateHtmlReport;
    private static generateTextReport;
    static getWcagRules(): ({
        id: string;
        title: string;
        description: string;
        level: "A";
        check: string;
    } | {
        id: string;
        title: string;
        description: string;
        level: "AA";
        check: string;
    })[];
}
export declare const auditTool: typeof AuditTool;
