export interface Plugin {
    name: string;
    version: string;
    description: string;
    hooks: PluginHooks;
    config?: Record<string, unknown>;
}
export interface PluginHooks {
    beforeGenerate?: (context: GenerationContext) => Promise<void> | void;
    afterGenerate?: (context: GenerationContext) => Promise<void> | void;
    onError?: (error: Error, context: GenerationContext) => Promise<void> | void;
}
export interface GenerationContext {
    projectName: string;
    template: string;
    outputDir: string;
    style?: string;
    options: Record<string, unknown>;
}
declare class PluginManager {
    private plugins;
    private pluginDir;
    constructor();
    loadPlugin(pluginPath: string): Promise<Plugin>;
    loadPluginsFromDir(): Promise<void>;
    getPlugin(name: string): Plugin | undefined;
    listPlugins(): Plugin[];
    hasPlugin(name: string): boolean;
    executeHook(hookName: keyof PluginHooks, context: GenerationContext, error?: Error): Promise<void>;
    createPlugin(name: string, version: string, description: string): Plugin;
    installPlugin(pluginName: string): Promise<void>;
    uninstallPlugin(pluginName: string): Promise<void>;
}
export declare const pluginManager: PluginManager;
export declare const createPlugin: (name: string, version: string, description: string, hooks?: PluginHooks) => Plugin;
export declare const officialPlugins: {
    deploy: {
        name: string;
        description: string;
        version: string;
    };
    analytics: {
        name: string;
        description: string;
        version: string;
    };
    cms: {
        name: string;
        description: string;
        version: string;
    };
    email: {
        name: string;
        description: string;
        version: string;
    };
};
export {};
