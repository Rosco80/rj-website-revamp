/**
 * generate-sitemap.mjs
 * Runs at build time (before vite build) to produce a complete public/sitemap.xml
 * that includes all static pages + every published Sanity blog post.
 */
import { createClient } from '@sanity/client';
import { writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const BASE_URL = 'https://rjwoodtrading.com';

const client = createClient({
    projectId: '2alzdb48',
    dataset: 'production',
    apiVersion: '2023-05-03',
    useCdn: true,
});

// Static pages carry no <lastmod>: stamping them with the build date on every deploy
// makes the value meaningless and teaches Google to ignore it. Blog posts use _updatedAt.
const staticPages = [
    '/',
    '/about',
    '/products',
    '/products/balau',
    '/products/merbau',
    '/products/teak',
    '/export/europe',
    '/export/middle-east',
    '/wood-comparison',
    '/compliance',
    '/vitrex',
    '/agarwood',
    '/blog',
    '/resources',
    '/quote',
    '/contact',
    '/privacy',
].map((url) => ({ url }));

// Google ignores <changefreq> and <priority>; it only uses <loc> and an accurate <lastmod>.
function urlEntry({ url, lastmod }) {
    return [
        '  <url>',
        `    <loc>${BASE_URL}${url}</loc>`,
        lastmod ? `    <lastmod>${lastmod}</lastmod>` : null,
        '  </url>',
    ].filter(Boolean).join('\n');
}

async function generate() {
    let posts = [];
    try {
        posts = await client.fetch(
            `*[_type == "post" && defined(slug.current) && !(_id in path("drafts.**"))]{ "slug": slug.current, publishedAt, _updatedAt } | order(publishedAt desc)`
        );
        console.log(`📝  Found ${posts.length} blog post(s) in Sanity`);
    } catch (err) {
        console.warn(`⚠️  Could not fetch posts from Sanity (${err.message}) — sitemap will contain static pages only`);
    }

    const entries = [
        ...staticPages.map(urlEntry),
        ...posts.map(({ slug, publishedAt, _updatedAt }) => urlEntry({
            url: `/blog/${slug}`,
            lastmod: (_updatedAt || publishedAt || new Date().toISOString()).split('T')[0],
        })),
    ].join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>`;

    const outPath = join(__dirname, '../public/sitemap.xml');
    writeFileSync(outPath, xml, 'utf8');
    console.log(`✅  Sitemap written: ${staticPages.length} static + ${posts.length} blog post(s)`);
}

generate();
