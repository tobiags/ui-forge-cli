export interface LintConfigOptions {
    projectType: 'frontend' | 'backend' | 'fullstack';
    framework?: 'nextjs' | 'express' | 'standalone';
    strict?: boolean;
    withPrettier?: boolean;
    withHusky?: boolean;
}
export declare function generateESLintConfig(outputDir: string, options: LintConfigOptions): Promise<void>;
export declare function generatePrettierConfig(outputDir: string): Promise<void>;
export declare function generateHuskyConfig(outputDir: string): Promise<void>;
export declare function generateCodeQualityConfigs(outputDir: string, options: LintConfigOptions): Promise<void>;
