// Build-time render entry, used only by scripts/prerender.mjs (never shipped to browsers).
/* eslint-disable react-refresh/only-export-components -- not a component module; never hot-reloaded */
import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import App from './App.jsx';
import { client } from './lib/sanity';
import { POSTS_LIST_QUERY, POST_BY_SLUG_QUERY, POSTS_KEY, postKey } from './lib/queries';
import { setServerPrerenderData } from './lib/prerenderData';

export { STATIC_ROUTES } from './lib/routes';

export async function listBlogSlugs() {
    return client.fetch(`*[_type == "post" && defined(slug.current)].slug.current`);
}

// Fetch the data a route needs, keyed the same way the pages read it with getPrerenderData().
export async function loadData(url) {
    if (url === '/blog') {
        return { [POSTS_KEY]: await client.fetch(POSTS_LIST_QUERY) };
    }
    const match = url.match(/^\/blog\/([^/]+)$/);
    if (match) {
        const slug = decodeURIComponent(match[1]);
        return { [postKey(slug)]: await client.fetch(POST_BY_SLUG_QUERY, { slug }) };
    }
    return {};
}

// Renders the same tree as main.jsx, with StaticRouter instead of BrowserRouter so
// hydration matches. prerender() waits for every lazy route and Suspense boundary.
export async function render(url, data = {}) {
    setServerPrerenderData(data);
    try {
        const { prelude } = await prerender(
            <StrictMode>
                <HelmetProvider>
                    <StaticRouter location={url}>
                        <App />
                    </StaticRouter>
                </HelmetProvider>
                <Analytics />
                <SpeedInsights />
            </StrictMode>
        );
        return await new Response(prelude).text();
    } finally {
        setServerPrerenderData(null);
    }
}
