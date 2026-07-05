import { type Ora } from 'ora';
export declare function setVerboseMode(enabled: boolean): void;
export declare function setDryRunMode(enabled: boolean): void;
export declare function isVerboseMode(): boolean;
export declare function isDryRunMode(): boolean;
interface Step {
    name: string;
    status: 'pending' | 'running' | 'done' | 'skip';
}
declare class ProgressTracker {
    private steps;
    private currentIndex;
    private spinner;
    start(steps: string[]): void;
    next(): void;
    skip(): void;
    getSteps(): Step[];
    render(): void;
    startSpinner(text: string): Ora;
    stopSpinner(success?: boolean, text?: string): void;
}
export declare const logger: {
    logo: () => void;
    welcome: () => void;
    miniLogo: () => void;
    banner: () => void;
    success: (message: string) => void;
    error: (message: string) => void;
    warning: (message: string) => void;
    info: (message: string) => void;
    debug: (message: string) => void;
    verbose: (message: string) => void;
    step: (current: number, total: number, message: string) => void;
    stepSimple: (message: string) => void;
    steps: (messages: string[], duration?: number) => void;
    done: () => void;
    header: (message: string) => void;
    divider: () => void;
    section: (title: string) => void;
    option: (key: string, label: string, description?: string) => void;
    nextSteps: (projectName: string) => void;
    aiProvider: (provider: string, type: "local" | "cloud") => void;
    warningBox: (title: string, messages: string[]) => void;
    errorBox: (title: string, message: string) => void;
    spinners: string[];
    spinIndex: number;
    spin: (message: string) => void;
    clearSpin: () => void;
    startSpinner: (text: string) => Ora;
    stopSpinner: (success?: boolean, text?: string) => void;
    progress: ProgressTracker;
    theme: Record<string, any>;
    asciiLogo: string;
    coolBanner: string;
    welcomeScreen: string;
    dryRun: {
        header: (message: string) => void;
        file: (action: "create" | "update" | "skip", path: string, reason?: string) => void;
        summary: (stats: {
            created: number;
            updated: number;
            skipped: number;
            total: number;
        }) => void;
    };
};
export {};
