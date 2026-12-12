/**
 * prerender.mjs
 * Runs after `vite build` (client) and `vite build --ssr src/entry-server.jsx` (renderer).
 * Writes a static HTML file per public route so crawlers, social scrapers and first paint get
 * real content and route-specific <head> tags instead of an empty SPA shell.
 *
 *   dist/index.html           "/"
 *   dist/<route>.html         every other route (served at /<route> via vercel.json cleanUrls)
 *   dist/404.html             served by Vercel with status 404 for unknown URLs
 *   dist/_app-shell.html      unrendered SPA shell for /studio and posts newer than the build
 *
 * No browser needed, so it runs on Vercel. Any render error fails the build, so a broken
 * deploy never replaces a working one.
 */
import { readFile, writeFile, mkdir, rm } from 'fs/promises';
import { dirname, join, resolve } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');

const { render, loadData, listBlogSlugs, STATIC_ROUTES } = await import(
    pathToFileURL(join(ssrDir, 'entry-server.js')).href
);

const shell = await readFile(join(distDir, 'index.html'), 'utf8');

// Homepage fallback tags (marked data-static-seo) are only for the unrendered shell; every
// prerendered page carries its own title/meta/canonical.
const pageTemplate = shell.replace(/^[ \t]*<(?:title|meta)\b[^\n]*\bdata-static-seo\b[^\n]*\n/gm, '');

const ROOT_RE = /<div id="root">[\s\S]*?<\/noscript>\s*<\/div>/;
if (!ROOT_RE.test(pageTemplate)) {
    throw new Error('prerender: could not find <div id="root"> with its <noscript> fallback in dist/index.html');
}

// React 19 emits hoisted <title>/<meta>/<link> elements at the start of a non-document render.
const LEADING_HEAD_TAGS_RE = /^(?:<(?:title|meta|link|base)\b[^>]*>(?:[^<]*<\/title>)?)*/;

// Escape characters that could end the inline <script> or break JS parsing. Built with
// fromCharCode so no backslash escapes need to survive editors and tooling.
const BACKSLASH = String.fromCharCode(92);
const LINE_SEPARATOR = String.fromCharCode(0x2028);
const PARAGRAPH_SEPARATOR = String.fromCharCode(0x2029);
const escapeJsonForScript = (value) =>
    JSON.stringify(value)
        .replaceAll('<', `${BACKSLASH}u003c`)
        .replaceAll(LINE_SEPARATOR, `${BACKSLASH}u2028`)
        .replaceAll(PARAGRAPH_SEPARATOR, `${BACKSLASH}u2029`);

const escapeAttr = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

function buildPage(route, html, data, { hydrate = true } = {}) {
    // A failed Suspense boundary is serialised as <!--$!-->: the server render hit an error.
    if (html.includes('<!--$!-->')) {
        throw new Error(`prerender: a component failed to render on the server for ${route}`);
    }
    const head = html.match(LEADING_HEAD_TAGS_RE)[0];
    const body = html.slice(head.length);
    const dataScript = Object.keys(data).length
        ? `\n  <script>window.__PRERENDER_DATA__=${escapeJsonForScript(data)}</script>`
        : '';
    // main.jsx hydrates only when data-prerendered equals the current pathname.
    const rootAttr = hydrate ? ` data-prerendered="${escapeAttr(route)}"` : '';

    return pageTemplate
        .replace('</head>', `  ${head}\n</head>`)
        .replace(ROOT_RE, () => `<div id="root"${rootAttr}>${body}</div>${dataScript}`);
}

function outputPath(route) {
    if (route === '/') return join(distDir, 'index.html');
    return join(distDir, `${route.replace(/^\//, '')}.html`);
}

async function writePage(file, contents) {
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, contents, 'utf8');
}

const slugs = await listBlogSlugs();
const routes = [...STATIC_ROUTES, ...slugs.map((slug) => `/blog/${encodeURIComponent(slug)}`)];

// Keep the unrendered shell for client-only routes before index.html is overwritten.
await writePage(join(distDir, '_app-shell.html'), shell);

const started = Date.now();
for (const route of routes) {
    const data = await loadData(route);
    const html = await render(route, data);
    await writePage(outputPath(route), buildPage(route, html, data));
    console.log(`  ✓ ${route}`);
}

// 404 page: real content for crawlers; the client renders fresh for whatever URL was requested.
const notFoundHtml = await render('/__not-found__');
await writePage(join(distDir, '404.html'), buildPage('/__not-found__', notFoundHtml, {}, { hydrate: false }));
console.log('  ✓ 404.html');

await rm(ssrDir, { recursive: true, force: true });
console.log(`✅  Prerendered ${routes.length} routes + 404 in ${((Date.now() - started) / 1000).toFixed(1)}s`);
