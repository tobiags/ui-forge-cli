export interface Locale {
    code: string;
    name: string;
    nativeName: string;
    direction: 'ltr' | 'rtl';
}
export declare const supportedLocales: Locale[];
export interface TranslationKey {
    key: string;
    defaultValue: string;
    description?: string;
}
export declare const commonTranslations: TranslationKey[];
export declare class i18nGenerator {
    static setup(projectPath: string, defaultLocale?: string): Promise<void>;
    static addLocale(projectPath: string, localeCode: string): Promise<void>;
    static extractTranslations(projectPath: string): Promise<void>;
    private static generateI18nConfig;
    private static generateLocaleFile;
    private static generateUseTranslationHook;
}
