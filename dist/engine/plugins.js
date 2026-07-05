import { logger } from '../utils/logger.js';
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
class PluginManager {
    plugins = new Map();
    pluginDir;
    constructor() {
        const cliDir = path.dirname(__dirname);
        const projectRoot = path.dirname(cliDir);
        this.pluginDir = path.join(projectRoot, 'plugins');
    }
    async loadPlugin(pluginPath) {
        try {
            const { default: plugin } = await import(pluginPath);
            if (!plugin.name || !plugin.hooks) {
                throw new Error('Invalid plugin: missing name or hooks');
            }
            this.plugins.set(plugin.name, plugin);
            logger.success(`Loaded plugin: ${plugin.name}`);
            return plugin;
        }
        catch (error) {
            logger.error(`Failed to load plugin from ${pluginPath}`);
            throw error;
        }
    }
    async loadPluginsFromDir() {
        try {
            const fsPromises = await import('fs/promises');
            const entries = await fsPromises.readdir(this.pluginDir);
            for (const entry of entries) {
                const entryPath = path.join(this.pluginDir, entry);
                const stats = await fsPromises.stat(entryPath);
                if (stats.isDirectory() && entry.startsWith('uiforge-')) {
                    const pluginPath = path.join(entryPath, 'index.js');
                    try {
                        await this.loadPlugin(pluginPath);
                    }
                    catch {
                        logger.warning(`Skipped plugin: ${entry}`);
                    }
                }
            }
        }
        catch {
            logger.debug('No plugins directory found');
        }
    }
    getPlugin(name) {
        return this.plugins.get(name);
    }
    listPlugins() {
        return Array.from(this.plugins.values());
    }
    hasPlugin(name) {
        return this.plugins.has(name);
    }
    async executeHook(hookName, context, error) {
        for (const plugin of this.plugins.values()) {
            const hook = plugin.hooks[hookName];
            if (hook) {
                try {
                    if (hookName === 'onError' && error) {
                        await hook(error, context);
                    }
                    else if (hookName !== 'onError') {
                        await hook(context);
                    }
                }
                catch (err) {
                    if (hookName !== 'onError') {
                        logger.error(`Plugin ${plugin.name} hook ${hookName} failed: ${err.message}`);
                    }
                }
            }
        }
    }
    createPlugin(name, version, description) {
        return {
            name,
            version,
            description,
            hooks: {},
        };
    }
    async installPlugin(pluginName) {
        logger.info(`Installing plugin: ${pluginName}`);
        logger.debug(`Plugin installation would run: npm install ${pluginName}`);
    }
    async uninstallPlugin(pluginName) {
        if (!this.plugins.has(pluginName)) {
            logger.warning(`Plugin ${pluginName} is not installed`);
            return;
        }
        this.plugins.delete(pluginName);
        logger.success(`Uninstalled plugin: ${pluginName}`);
    }
}
export const pluginManager = new PluginManager();
export const createPlugin = (name, version, description, hooks = {}) => ({
    name,
    version,
    description,
    hooks,
});
export const officialPlugins = {
    deploy: {
        name: '@uiforge/deploy',
        description: 'One-click deployment to Vercel, Netlify, and more',
        version: '1.0.0',
    },
    analytics: {
        name: '@uiforge/analytics',
        description: 'Add analytics to your generated projects',
        version: '1.0.0',
    },
    cms: {
        name: '@uiforge/cms',
        description: 'Integrate with popular CMS platforms',
        version: '1.0.0',
    },
    email: {
        name: '@uiforge/email',
        description: 'Email templates and sending integration',
        version: '1.0.0',
    },
};
