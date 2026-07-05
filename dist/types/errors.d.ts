export declare enum ErrorCode {
    TEMPLATE_NOT_FOUND = "TEMPLATE_NOT_FOUND",
    STYLE_NOT_FOUND = "STYLE_NOT_FOUND",
    INVALID_PROJECT_NAME = "INVALID_PROJECT_NAME",
    INVALID_TEMPLATE = "INVALID_TEMPLATE",
    INVALID_STYLE = "INVALID_STYLE",
    DIRECTORY_EXISTS = "DIRECTORY_EXISTS",
    PERMISSION_DENIED = "PERMISSION_DENIED",
    FILE_WRITE_ERROR = "FILE_WRITE_ERROR",
    FILE_READ_ERROR = "FILE_READ_ERROR",
    NETWORK_ERROR = "NETWORK_ERROR",
    AI_PROVIDER_ERROR = "AI_PROVIDER_ERROR",
    DATABASE_ERROR = "DATABASE_ERROR",
    AUTH_ERROR = "AUTH_ERROR",
    CONFIG_ERROR = "CONFIG_ERROR",
    VALIDATION_ERROR = "VALIDATION_ERROR",
    UNKNOWN_ERROR = "UNKNOWN_ERROR"
}
export declare class UIForgeError extends Error {
    code: ErrorCode;
    hint?: string | undefined;
    details?: Record<string, unknown> | undefined;
    constructor(message: string, code: ErrorCode, hint?: string | undefined, details?: Record<string, unknown> | undefined);
    toJSON(): {
        name: string;
        message: string;
        code: ErrorCode;
        hint: string | undefined;
        details: Record<string, unknown> | undefined;
    };
    toString(): string;
}
export declare class TemplateNotFoundError extends UIForgeError {
    constructor(templateId: string);
}
export declare class StyleNotFoundError extends UIForgeError {
    constructor(styleName: string);
}
export declare class InvalidProjectNameError extends UIForgeError {
    constructor(name: string);
}
export declare class DirectoryExistsError extends UIForgeError {
    constructor(directory: string);
}
export declare class ValidationError extends UIForgeError {
    constructor(field: string, message: string);
}
export declare class AIProviderError extends UIForgeError {
    constructor(provider: string, message: string);
}
export declare class ConfigError extends UIForgeError {
    constructor(message: string, file?: string);
}
export declare function isUIForgeError(error: unknown): error is UIForgeError;
export declare function formatError(error: unknown): string;
