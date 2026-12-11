import { Helmet } from 'react-helmet-async'

const SITE_URL = 'https://rjwoodtrading.com'
const SITE_NAME = 'R&J Wood Trading'
const DEFAULT_IMAGE = '/og-default.jpg'

// URL prefixes that group pages but have no page of their own (e.g. /export/europe exists, /export doesn't).
const NON_PAGE_PATHS = new Set(['/export'])

// Social scrapers and schema validators require absolute URLs.
const toAbsoluteUrl = (url) => (url && url.startsWith('/') ? `${SITE_URL}${url}` : url)

// "middle-east" -> "Middle East"
const humanizeSlug = (slug) =>
    decodeURIComponent(slug)
        .split('-')
        .filter(Boolean)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')

// Accepts either a single `schema` object or a `schemas` array.
// Multiple schemas = multiple <script type="application/ld+json"> blocks per page.
// `breadcrumbs` optionally overrides the auto-generated labels, one per path segment.
export default function SEO({
    title,
    description,
    canonical,
    image,
    type = 'website',
    breadcrumbs,
    noindex = false,
    schema,
    schemas,
}) {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} - Sustainable Timber Supplier Malaysia`
    const metaImage = toAbsoluteUrl(image || DEFAULT_IMAGE)
    const canonicalUrl = canonical ? `${SITE_URL}${canonical}` : null

    // Normalise: always work with an array
    const customSchemas = schemas
        ? schemas
        : schema
            ? [schema]
            : []

    // Base Architecture for AEO: Every page has a Breadcrumb List (unless it's homepage)
    const urlPath = canonical ? canonical.split('/').filter(Boolean) : [];
    const crumbs = urlPath
        .map((pathChunk, index) => ({
            name: breadcrumbs?.[index] || humanizeSlug(pathChunk),
            path: `/${urlPath.slice(0, index + 1).join('/')}`,
            isLast: index === urlPath.length - 1,
        }))
        // Every breadcrumb item must link to a real page; skip path prefixes that have no route.
        .filter((crumb) => crumb.isLast || !NON_PAGE_PATHS.has(crumb.path));
    const breadcrumbSchema = crumbs.length > 0 ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": SITE_URL
            },
            ...crumbs.map((crumb, index) => ({
                "@type": "ListItem",
                "position": index + 2,
                "name": crumb.name,
                "item": `${SITE_URL}${crumb.path}`
            }))
        ]
    } : null;

    const finalSchemas = [...customSchemas];
    if (breadcrumbSchema) {
        finalSchemas.push(breadcrumbSchema);
    }

    // SiteNavigationElement schema
    finalSchemas.push({
        "@context": "https://schema.org",
        "@type": "ItemList",
        "itemListElement": [
            { "@type": "SiteNavigationElement", "position": 1, "name": "Home", "url": "https://rjwoodtrading.com/" },
            { "@type": "SiteNavigationElement", "position": 2, "name": "About Us", "url": "https://rjwoodtrading.com/about" },
            { "@type": "SiteNavigationElement", "position": 3, "name": "Products", "url": "https://rjwoodtrading.com/products" },
            { "@type": "SiteNavigationElement", "position": 4, "name": "Vitrex Timber Industries", "url": "https://rjwoodtrading.com/vitrex" },
            { "@type": "SiteNavigationElement", "position": 5, "name": "Agarwood", "url": "https://rjwoodtrading.com/agarwood" },
            { "@type": "SiteNavigationElement", "position": 6, "name": "Blog", "url": "https://rjwoodtrading.com/blog" },
            { "@type": "SiteNavigationElement", "position": 7, "name": "Resources", "url": "https://rjwoodtrading.com/resources" }
        ]
    });

    return (
        <Helmet>
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            {noindex && <meta name="robots" content="noindex, follow" />}
            {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

            {/* Single-language site: one URL serves every region, so only en + x-default apply */}
            {canonicalUrl && <link rel="alternate" hrefLang="en" href={canonicalUrl} />}
            {canonicalUrl && <link rel="alternate" hrefLang="x-default" href={canonicalUrl} />}

            {/* Open Graph */}
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={metaImage} />
            {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
            <meta property="og:type" content={type} />
            <meta property="og:site_name" content={SITE_NAME} />

            {/* Twitter Card */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={metaImage} />

            {/* JSON-LD Structured Data — one block per schema */}
            {finalSchemas.map((s, i) => (
                <script key={i} type="application/ld+json">
                    {JSON.stringify(s)}
                </script>
            ))}
        </Helmet>
    )
}
