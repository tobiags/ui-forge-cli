export interface ComponentDefinition {
    name: string;
    category: string;
    description: string;
    dependencies: string[];
    file: string;
}
export declare const componentRegistry: ComponentDefinition[];
export declare class ComponentRegistry {
    static list(search?: string, category?: string): ComponentDefinition[];
    static get(name: string): ComponentDefinition | undefined;
    static getByCategory(category: string): ComponentDefinition[];
    static getCategories(): string[];
    static addComponent(name: string, projectPath: string): Promise<void>;
    private static generateComponentCode;
    private static generateGenericComponent;
    private static toPascalCase;
}
