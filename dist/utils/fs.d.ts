export declare function ensureDir(dirPath: string): Promise<void>;
export declare function copyDir(src: string, dest: string): Promise<void>;
export declare function writeFile(filePath: string, content: string): Promise<void>;
export declare function readFile(filePath: string): Promise<string>;
export declare function fileExists(filePath: string): Promise<boolean>;
export declare function removeDir(dirPath: string): Promise<void>;
export declare function getProjectRoot(): string;
export declare function getTemplatePath(templateName: string): string;
