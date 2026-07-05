export interface AnalyticsConfig {
    provider: 'plausible' | 'umami' | 'google' | 'none';
    trackingId?: string;
    domain?: string;
    apiKey?: string;
}
export interface AnalyticsScript {
    src?: string;
    content?: string;
    attrs?: Record<string, string>;
}
export declare class AnalyticsManager {
    static setup(projectPath: string, provider: string, trackingId?: string): Promise<void>;
    static remove(projectPath: string): Promise<void>;
    static getConfig(projectPath: string): Promise<AnalyticsConfig | null>;
    private static generateAnalyticsComponent;
    private static generateUseAnalyticsHook;
    private static updateLayout;
    private static updatePackageJson;
}
export declare const analyticsManager: typeof AnalyticsManager;
