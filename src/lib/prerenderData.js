// Data fetched at build time and inlined into prerendered HTML as window.__PRERENDER_DATA__.
// Pages read it on their first render so the client output matches the server HTML during
// hydration, instead of starting from a loading state and refetching.

let serverData = null;

export function setServerPrerenderData(data) {
    serverData = data;
}

export function getPrerenderData(key) {
    const store = serverData ?? (typeof window !== 'undefined' ? window.__PRERENDER_DATA__ : null);
    return store ? store[key] : undefined;
}
