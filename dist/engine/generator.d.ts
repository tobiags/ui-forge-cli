import { type DesignLanguage } from "../design-languages/registry.js";
import { type GenerationOptions, type BackendOptions } from "../types/index.js";
export declare class Generator {
    initProject(options: GenerationOptions): Promise<void>;
    createTemplate(options: GenerationOptions): Promise<void>;
    private performDryRun;
    private parseGeneratedCopy;
    private injectAICopy;
    addSection(sectionName: string, outputDir: string, position?: "start" | "end"): Promise<void>;
    generateDesignSystem(outputDir: string, designLanguage?: DesignLanguage): Promise<void>;
    private createNextJSProject;
    private createFullProject;
    private setupShadcn;
    private generateFromRegistry;
    private generateLayoutComponent;
    private generatePageComponent;
    private toPascalCase;
    private generateHeroSection;
    private generateFeaturesSection;
    private generateTestimonialsSection;
    private generatePricingSection;
    private generateCTASection;
    private generateFooterSection;
    private generateNavbarSection;
    private sleep;
    createBackend(options: BackendOptions): Promise<void>;
}
export declare const generator: Generator;
