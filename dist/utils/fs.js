import fs from 'fs-extra';
import path from 'path';
import { logger } from './logger.js';
export async function ensureDir(dirPath) {
    await fs.ensureDir(dirPath);
}
export async function copyDir(src, dest) {
    await fs.copy(src, dest);
    logger.success(`Copied ${path.basename(src)} to ${path.basename(dest)}`);
}
export async function writeFile(filePath, content) {
    await fs.ensureDir(path.dirname(filePath));
    await fs.writeFile(filePath, content, 'utf-8');
}
export async function readFile(filePath) {
    return fs.readFile(filePath, 'utf-8');
}
export async function fileExists(filePath) {
    return fs.pathExists(filePath);
}
export async function removeDir(dirPath) {
    await fs.remove(dirPath);
}
export function getProjectRoot() {
    return process.cwd();
}
export function getTemplatePath(templateName) {
    return path.join(import.meta.dirname, '..', 'templates', templateName);
}
