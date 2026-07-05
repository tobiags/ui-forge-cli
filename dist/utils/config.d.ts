export interface UIForgeConfig {
    version: string;
    defaults: {
        template?: string;
        style?: string;
        database?: string;
        auth?: string;
    };
    git?: {
        autoInit: boolean;
        autoPush: boolean;
    };
    install?: {
        autoInstall: boolean;
        packageManager: 'npm' | 'yarn' | 'pnpm';
    };
    output?: {
        directory: string;
    };
}
export interface ResolvedConfig extends UIForgeConfig {
    sources: {
        global: Partial<UIForgeConfig>;
        project: Partial<UIForgeConfig>;
        cli: Partial<UIForgeConfig>;
    };
}
export declare function loadGlobalConfig(): Promise<Partial<UIForgeConfig> | null>;
export declare function loadProjectConfig(projectPath?: string): Promise<Partial<UIForgeConfig> | null>;
export declare function loadEnvConfig(): Promise<Partial<UIForgeConfig>>;
export declare function resolveConfig(options: {
    template?: string;
    style?: string;
    database?: string;
    auth?: string;
    git?: boolean;
    push?: boolean;
    install?: boolean;
    projectPath?: string;
}): Promise<ResolvedConfig>;
export declare function saveProjectConfig(config: Partial<UIForgeConfig>, projectPath?: string): Promise<void>;
export declare function saveGlobalConfig(config: Partial<UIForgeConfig>): Promise<void>;
