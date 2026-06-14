const VAR_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

export function extractVariables(text) {
    const seen = new Set();
    let match;
    VAR_REGEX.lastIndex = 0;
    while ((match = VAR_REGEX.exec(text)) !== null) {
        seen.add(match[1]);
    }
    return [...seen];
}
