export class OllamaProvider {
    name = 'ollama';
    url;
    model;
    constructor(config = {}) {
        this.url = config.ollamaUrl || 'http://localhost:11434';
        this.model = config.model || 'llama3';
    }
    async isAvailable() {
        try {
            const response = await fetch(`${this.url}/api/tags`, {
                method: 'GET',
                signal: AbortSignal.timeout(3000),
            });
            return response.ok;
        }
        catch {
            return false;
        }
    }
    async generate(prompt) {
        try {
            const response = await fetch(`${this.url}/api/generate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    model: this.model,
                    prompt,
                    stream: false,
                }),
            });
            if (!response.ok) {
                throw new Error(`Ollama error: ${response.status}`);
            }
            const data = await response.json();
            return {
                content: data.response,
                provider: this.name,
                success: true,
            };
        }
        catch (error) {
            return {
                content: '',
                provider: this.name,
                success: false,
                error: error instanceof Error ? error.message : 'Unknown error',
            };
        }
    }
    async generateCopy(context) {
        const prompt = `Generate compelling marketing copy for the following context. Keep it concise, professional, and conversion-focused:

${context}

Respond with ONLY the copy, no explanations.`;
        return this.generate(prompt);
    }
    async generateSectionSuggestions(pageType) {
        const prompt = `Suggest the best sections for a ${pageType} landing page. Consider conversion optimization and modern design patterns. 
Respond with a JSON array of section names only, like: ["hero", "features", "pricing"]`;
        return this.generate(prompt);
    }
}
