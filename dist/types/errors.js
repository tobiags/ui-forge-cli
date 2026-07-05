export var ErrorCode;
(function (ErrorCode) {
    ErrorCode["TEMPLATE_NOT_FOUND"] = "TEMPLATE_NOT_FOUND";
    ErrorCode["STYLE_NOT_FOUND"] = "STYLE_NOT_FOUND";
    ErrorCode["INVALID_PROJECT_NAME"] = "INVALID_PROJECT_NAME";
    ErrorCode["INVALID_TEMPLATE"] = "INVALID_TEMPLATE";
    ErrorCode["INVALID_STYLE"] = "INVALID_STYLE";
    ErrorCode["DIRECTORY_EXISTS"] = "DIRECTORY_EXISTS";
    ErrorCode["PERMISSION_DENIED"] = "PERMISSION_DENIED";
    ErrorCode["FILE_WRITE_ERROR"] = "FILE_WRITE_ERROR";
    ErrorCode["FILE_READ_ERROR"] = "FILE_READ_ERROR";
    ErrorCode["NETWORK_ERROR"] = "NETWORK_ERROR";
    ErrorCode["AI_PROVIDER_ERROR"] = "AI_PROVIDER_ERROR";
    ErrorCode["DATABASE_ERROR"] = "DATABASE_ERROR";
    ErrorCode["AUTH_ERROR"] = "AUTH_ERROR";
    ErrorCode["CONFIG_ERROR"] = "CONFIG_ERROR";
    ErrorCode["VALIDATION_ERROR"] = "VALIDATION_ERROR";
    ErrorCode["UNKNOWN_ERROR"] = "UNKNOWN_ERROR";
})(ErrorCode || (ErrorCode = {}));
export class UIForgeError extends Error {
    code;
    hint;
    details;
    constructor(message, code, hint, details) {
        super(message);
        this.code = code;
        this.hint = hint;
        this.details = details;
        this.name = 'UIForgeError';
        Error.captureStackTrace(this, this.constructor);
    }
    toJSON() {
        return {
            name: this.name,
            message: this.message,
            code: this.code,
            hint: this.hint,
            details: this.details,
        };
    }
    toString() {
        let result = `[${this.code}] ${this.message}`;
        if (this.hint) {
            result += `\n💡 Hint: ${this.hint}`;
        }
        return result;
    }
}
export class TemplateNotFoundError extends UIForgeError {
    constructor(templateId) {
        super(`Template "${templateId}" not found`, ErrorCode.TEMPLATE_NOT_FOUND, 'Run "uiforge list" to see available templates', { templateId });
    }
}
export class StyleNotFoundError extends UIForgeError {
    constructor(styleName) {
        super(`Design style "${styleName}" not found`, ErrorCode.STYLE_NOT_FOUND, 'Run "uiforge styles" to see available styles', { styleName });
    }
}
export class InvalidProjectNameError extends UIForgeError {
    constructor(name) {
        super(`Invalid project name "${name}"`, ErrorCode.INVALID_PROJECT_NAME, 'Use lowercase letters, numbers, and hyphens only', { name });
    }
}
export class DirectoryExistsError extends UIForgeError {
    constructor(directory) {
        super(`Directory "${directory}" already exists`, ErrorCode.DIRECTORY_EXISTS, 'Choose a different name or remove the existing directory', { directory });
    }
}
export class ValidationError extends UIForgeError {
    constructor(field, message) {
        super(`Validation failed for "${field}": ${message}`, ErrorCode.VALIDATION_ERROR, undefined, { field });
    }
}
export class AIProviderError extends UIForgeError {
    constructor(provider, message) {
        super(`AI provider error (${provider}): ${message}`, ErrorCode.AI_PROVIDER_ERROR, 'Check your API key or try again later', { provider });
    }
}
export class ConfigError extends UIForgeError {
    constructor(message, file) {
        super(`Configuration error${file ? ` in ${file}` : ''}: ${message}`, ErrorCode.CONFIG_ERROR, 'Check your configuration file and try again', { file });
    }
}
export function isUIForgeError(error) {
    return error instanceof UIForgeError;
}
export function formatError(error) {
    if (isUIForgeError(error)) {
        return error.toString();
    }
    if (error instanceof Error) {
        return `Error: ${error.message}`;
    }
    return 'An unknown error occurred';
}
