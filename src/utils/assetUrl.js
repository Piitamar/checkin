/** Resolve a file from Vite's public directory relative to the packaged renderer. */
export function assetUrl(path) {
    const relativePath = String(path).replace(/^\.\//, "").replace(/^\/+/, "");
    return `${import.meta.env.BASE_URL}${relativePath}`;
}
