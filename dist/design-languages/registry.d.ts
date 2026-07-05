export interface DesignLanguageTokens {
    colors: Record<string, string>;
    borderRadius: Record<string, string>;
    spacing: Record<string, string>;
}
export interface DesignLanguageTypography {
    fontFamily: Record<string, string[]>;
    fontSize: Record<string, [string, {
        lineHeight: string;
    }]>;
    fontWeight: Record<string, string>;
    letterSpacing: Record<string, string>;
}
export interface DesignLanguageEffects {
    shadows: Record<string, string>;
    gradients: Record<string, string>;
    blur: Record<string, string>;
    transitions: Record<string, string>;
}
export interface DesignLanguageLayout {
    containerMaxWidth: string;
    sectionPadding: string;
    gridGap: string;
    cardPadding: string;
    navbarHeight: string;
    [key: string]: unknown;
}
export interface DesignLanguage {
    name: string;
    description: string;
    tokens: DesignLanguageTokens;
    typography: DesignLanguageTypography;
    effects: DesignLanguageEffects;
    layout: DesignLanguageLayout;
}
export declare function listStyles(): Promise<DesignLanguage[]>;
export declare function getStyle(name: string): Promise<DesignLanguage | null>;
export declare function styleExists(name: string): Promise<boolean>;
export declare function getDefaultStyle(): Promise<DesignLanguage>;
export declare function mergeTokens(base: DesignLanguageTokens, override: Partial<DesignLanguageTokens>): DesignLanguageTokens;
export declare function generateStyleCSSVariables(style: DesignLanguage): string;
export declare function generateStyleTailwindConfig(style: DesignLanguage): string;
export declare const designLanguageRegistry: {
    listStyles: typeof listStyles;
    getStyle: typeof getStyle;
    styleExists: typeof styleExists;
    getDefaultStyle: typeof getDefaultStyle;
    mergeTokens: typeof mergeTokens;
    generateStyleCSSVariables: typeof generateStyleCSSVariables;
    generateStyleTailwindConfig: typeof generateStyleTailwindConfig;
};
