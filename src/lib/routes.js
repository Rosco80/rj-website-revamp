// Public, indexable routes that are not generated from Sanity.
// Used by scripts/generate-sitemap.mjs and scripts/prerender.mjs: add a page here and it
// is both listed in the sitemap and prerendered to static HTML.
// Species and export-region slugs must match the keys in Species.jsx / ExportRegion.jsx.
export const STATIC_ROUTES = [
    '/',
    '/about',
    '/products',
    '/products/balau',
    '/products/merbau',
    '/products/teak',
    '/products/keruing',
    '/products/plywood',
    '/products/hardwood-flooring',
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
];
