import tools from '$lib/data/tools.json';
import { categoryToSlug } from '$lib/data/schema';
import { comparePairs } from '$lib/data/compare';
import { alternativesPages, alternativesProblems } from '$lib/data/alternatives';
import { landingPages } from '$lib/data/landing-pages';

export const prerender = true;

function escapeXml(unsafe: string) {
    return unsafe.replace(/[<>&"']/g, (c) => {
        switch (c) {
            case '<': return '&lt;';
            case '>': return '&gt;';
            case '&': return '&amp;';
            case '"': return '&quot;';
            case "'": return '&apos;';
            default: return c;
        }
    });
}

export async function GET() {
    const site = 'https://predictiontools.directory';
    const pages = [
        '/',
        '/submit',
        '/privacy',
        '/terms'
    ];

    // One entry per researched pair, derived from `compareWith` on the records: hand-written
    // pages keep their own slug, generated ones follow <a>-vs-<b> in alphabetical order.
    const compareSlugs = comparePairs().map((pair) => pair.slug);

    // Hand-maintained editorial pages. A dated monthly edition is not a daily page, so it gets
    // its own changefreq rather than riding on the 'daily' static list above.
    const editorialPages = [
        '/best/prediction-market-platforms',
        '/best/custom-index-creation-tools'
    ];

    // Data-driven landing pages by market (and later by use case), generated from tools.json.
    const landingPagePaths = landingPages().map(page => '/best/' + page.slug);

    // Alternatives pages are written by hand in alternatives.ts rather than derived from
    // `compareWith`, so this build step is what asserts their subject and alternative slugs
    // still exist in tools.json — a missing one would ship a table with an empty column.
    const alternativeProblems = alternativesProblems();
    if (alternativeProblems.length > 0) {
        throw new Error(`Alternatives pages reference missing tools: ${alternativeProblems.join('; ')}`);
    }

    // Reference pages that explain the market rather than list tools. They change when the law
    // does, which is more often than a monthly edition but less often than the directory.
    const referencePages = [
        '/learn/prediction-markets'
    ];

    const categories = [...new Set(tools.map(tool => tool.category))];

    // <lastmod> is optional in the sitemap protocol, so pages without a data-backed date
    // (static, editorial, reference) simply omit it. Tool pages use the record's
    // lastVerified; categories and compare pages use the newest lastVerified of their
    // members, so a re-verified tool also bumps the pages that list it.
    const newestVerified = (list: { lastVerified?: string }[]) =>
        list.reduce((max, t) => (t.lastVerified && t.lastVerified > max ? t.lastVerified : max), '');

    const comparePairsList = comparePairs();
    const compareBySlug = new Map(comparePairsList.map((pair) => [pair.slug, pair]));

    type UrlEntry = {
        loc: string;
        changefreq: string;
        priority: string;
        lastmod?: string;
    };

    const urlEntries: UrlEntry[] = [
        ...pages.map(page => ({
            loc: `${site}${page}`,
            changefreq: 'daily',
            priority: page === '/' ? '1.0' : '0.8'
        })),
        ...categories.map(category => ({
            loc: `${site}/category/${categoryToSlug(category)}`,
            changefreq: 'weekly',
            priority: '0.8',
            lastmod: newestVerified(tools.filter(tool => tool.category === category))
        })),
        ...tools.map(tool => ({
            loc: `${site}/tool/${tool.slug}`,
            changefreq: 'weekly',
            priority: '0.9',
            lastmod: tool.lastVerified ?? ''
        })),
        ...compareSlugs.map(slug => {
            const pair = compareBySlug.get(slug);
            return {
                loc: `${site}/compare/${slug}`,
                changefreq: 'weekly',
                priority: '0.8',
                lastmod: pair ? newestVerified([pair.a, pair.b]) : ''
            };
        }),
        ...editorialPages.map(page => ({
            loc: `${site}${page}`,
            changefreq: 'monthly',
            priority: '0.9'
        })),
        ...landingPagePaths.map(page => ({
            loc: `${site}${page}`,
            changefreq: 'weekly',
            priority: '0.8'
        })),
        // Alternatives pages carry the date their facts were checked, so lastmod comes from the
        // page rather than from a tool record.
        ...alternativesPages().map(page => ({
            loc: `${site}/compare/${page.slug}`,
            changefreq: 'monthly',
            priority: '0.8',
            lastmod: page.checked
        })),
        ...referencePages.map(page => ({
            loc: `${site}${page}`,
            changefreq: 'weekly',
            priority: '0.9'
        }))
    ];

    // Element order is not free: the sitemap XSD declares tUrl as an xsd:sequence of
    // loc, lastmod, changefreq, priority — lastmod must sit directly after loc. Emitting it
    // after priority (as this did until 2026-12-04) makes the whole urlset schema-invalid.
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries.map(entry => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>${entry.lastmod ? `
    <lastmod>${entry.lastmod}</lastmod>` : ''}
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

    return new Response(sitemap, {
        headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 'public, max-age=3600'
        }
    });
}
