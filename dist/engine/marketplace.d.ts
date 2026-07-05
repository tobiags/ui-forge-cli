export interface MarketplaceTemplate {
    id: string;
    name: string;
    description: string;
    author: string;
    authorUrl?: string;
    thumbnail?: string;
    tags: string[];
    featured: boolean;
    downloads: number;
    rating: number;
    createdAt: string;
    updatedAt: string;
    components?: string[];
    style?: string;
}
export declare class Marketplace {
    private templates;
    private installed;
    list(): Promise<MarketplaceTemplate[]>;
    featured(): Promise<MarketplaceTemplate[]>;
    search(query: string): Promise<MarketplaceTemplate[]>;
    get(id: string): Promise<MarketplaceTemplate | undefined>;
    install(templateId: string): Promise<void>;
    uninstall(templateId: string): Promise<void>;
    getInstalled(): Promise<MarketplaceTemplate[]>;
    rate(templateId: string, rating: number): Promise<void>;
    getByCategory(category: string): Promise<MarketplaceTemplate[]>;
    getCategories(): Promise<string[]>;
    getTrending(): Promise<MarketplaceTemplate[]>;
    getNewest(): Promise<MarketplaceTemplate[]>;
    submitTemplate(template: Omit<MarketplaceTemplate, 'id' | 'downloads' | 'rating' | 'createdAt' | 'updatedAt'>): Promise<string>;
    getStats(): Promise<{
        totalTemplates: number;
        totalDownloads: number;
        averageRating: number;
        categories: number;
    }>;
    private simulateNetworkDelay;
}
export declare const marketplace: Marketplace;
