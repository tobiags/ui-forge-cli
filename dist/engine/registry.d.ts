import type { AIProvider } from '../ai/provider.js';
export interface TemplateConfig {
    name: string;
    description: string;
    sections: string[];
    tags: string[];
    color?: string;
}
export type ProjectType = 'frontend' | 'backend';
export interface Template {
    id: string;
    name: string;
    description: string;
    sections: string[];
    tags: string[];
    color?: string;
    files: TemplateFile[];
    projectType?: ProjectType;
}
export interface TemplateFile {
    path: string;
    content: string;
    isTemplate?: boolean;
}
export interface TemplateSection {
    name: string;
    component: string;
    animation?: string;
}
declare class TemplateRegistry {
    private templates;
    constructor();
    private loadTemplates;
    register(template: Template): void;
    get(id: string): Template | undefined;
    list(): Template[];
    listByType(type: ProjectType): Template[];
    exists(id: string): boolean;
    getByTag(tag: string): Template[];
}
declare class AIManager {
    private providers;
    private activeProvider;
    constructor();
    initialize(): Promise<AIProvider | null>;
    getProvider(): AIProvider | null;
    isEnabled(): boolean;
}
export declare const registry: TemplateRegistry;
export declare const aiManager: AIManager;
export {};
