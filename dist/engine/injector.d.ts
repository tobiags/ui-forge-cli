export interface InjectionTarget {
    file: string;
    anchor: string;
    position: 'before' | 'after' | 'replace';
}
export interface InjectionConfig {
    component: string;
    import?: string;
    target: InjectionTarget;
}
export interface SectionDefinition {
    name: string;
    component: string;
    imports: string[];
    description: string;
}
export declare const availableSections: SectionDefinition[];
export declare class Injector {
    inject(config: InjectionConfig): Promise<void>;
    private performInjection;
    injectImport(filePath: string, importStatement: string): Promise<void>;
    injectComponent(filePath: string, componentTag: string, position?: 'start' | 'end'): Promise<void>;
    addSectionToProject(projectPath: string, sectionName: string, position?: 'start' | 'end'): Promise<void>;
    private generateSectionComponent;
    updateConfig(filePath: string, key: string, value: unknown): Promise<void>;
    addToArray(filePath: string, arrayPath: string, item: unknown): Promise<void>;
    updateProjectStyle(projectPath: string, style: string, primaryColor?: string): Promise<void>;
    private updateTailwindColor;
    private updateCSSVariables;
    addDarkMode(projectPath: string): Promise<void>;
    private toPascalCase;
}
export declare const injector: Injector;
