export interface TestConfig {
    framework: 'playwright' | 'cypress' | 'vitest';
    componentTests?: boolean;
    e2eTests?: boolean;
}
export declare class TestingScaffold {
    static setup(projectPath: string, framework?: string): Promise<void>;
    static generateComponentTests(projectPath: string): Promise<void>;
    static generateE2ETests(projectPath: string): Promise<void>;
    private static setupPlaywright;
    private static setupCypress;
    private static setupVitest;
    private static setupBaseFiles;
    private static generateComponentTest;
    private static generateHomePageTest;
    private static generateNavigationTest;
    private static updatePackageJson;
}
export declare const testingScaffold: typeof TestingScaffold;
