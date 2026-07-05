import type { AIProvider, AIResponse, AIConfig } from './provider.js';
export declare class GroqProvider implements AIProvider {
    name: string;
    private apiKey;
    private model;
    constructor(config?: AIConfig);
    isAvailable(): Promise<boolean>;
    generate(prompt: string): Promise<AIResponse>;
    generateCopy(context: string): Promise<AIResponse>;
    generateSectionSuggestions(pageType: string): Promise<AIResponse>;
}
