import tools from '$lib/data/tools.json';
import categories from '$lib/data/categories.json';
import { CATEGORIES, categoryToSlug, type Tool } from '$lib/data/schema';
import { comparePairs } from '$lib/data/compare';
import { alternativesPages } from '$lib/data/alternatives';
import { BEST_OF_EDITION, CUSTOM_INDEX_EDITION } from '$lib/data/best-of';
import { landingPages } from '$lib/data/landing-pages';

export const prerender = true;

// /llms.txt follows the llmstxt.org format: an H1, a blockquote summary, then
// H2 sections of markdown links. It is generated from tools.json at build time,
// so new listings, renames and status changes show up without a separate edit.
const SITE = 'https://predictiontools.directory';

const allTools = tools as unknown as Tool[];
const categoryDescriptions: Record<string, string> = categories;

// Only status "active" listings are offered to AI crawlers as usable tools.
const isActive = (tool: Tool) => tool.status === 'active';

const oneLine = (text: string) => text.replace(/\s+/g, ' ').trim();

const toolLine = (tool: Tool) =>
    '- [' + tool.name + '](' + SITE + '/tool/' + tool.slug + '): ' + oneLine(tool.shortDescription);

function buildLlmsTxt(): string {
    const active = allTools.filter(isActive);
    const lines: string[] = [];

    lines.push('# predictiontools.directory', '');
    lines.push(
        '> An open-source directory of prediction market tools: trading terminals, analytics dashboards, AI agents and bots, market intelligence, research and OSINT resources, and APIs and infrastructure for Polymarket, Kalshi, Manifold and other venues. Each tool has its own page with a description, pricing, supported markets and links.',
        ''
    );
    lines.push(
        'The directory currently lists ' + allTools.length + ' tools, ' + active.length + ' of them marked active. Only active tools are listed below; the full dataset is public at https://github.com/tgel0/prediction-tools-directory.',
        ''
    );

    lines.push('## Main pages', '');
    lines.push('- [Home](' + SITE + '/): the full directory, grouped by category, with search.');
    lines.push('- [Submit a tool](' + SITE + '/submit): how to suggest a tool for the directory.');
    lines.push('');

    lines.push('## Categories', '');
    for (const category of CATEGORIES) {
        const count = active.filter((tool) => tool.category === category).length;
        const desc = categoryDescriptions[category];
        lines.push(
            '- [' + category + '](' + SITE + '/category/' + categoryToSlug(category) + '): ' + count + ' active tools.' + (desc ? ' ' + oneLine(desc) : '')
        );
    }
    lines.push('');

    lines.push('## Guides and comparisons', '');
    lines.push(
        '- [Best prediction market platforms (' + BEST_OF_EDITION + ')](' + SITE + '/best/prediction-market-platforms): sourced comparison of the leading venues.'
    );
    lines.push(
        '- [Best custom index creation tools (' + CUSTOM_INDEX_EDITION + ')](' + SITE + '/best/custom-index-creation-tools): sourced guide to prediction market index builders.'
    );
    lines.push(
        '- [What are prediction markets?](' + SITE + '/learn/prediction-markets): sourced explainer on how prediction markets work and how they are regulated.'
    );
    for (const pair of comparePairs()) {
        lines.push('- [' + pair.a.name + ' vs ' + pair.b.name + '](' + SITE + '/compare/' + pair.slug + '): side-by-side comparison.');
    }
    for (const page of alternativesPages()) {
        lines.push('- [' + page.title + '](' + SITE + '/compare/' + page.slug + ')');
    }
    lines.push('');
    const markets = landingPages().filter((page) => page.config.kind === 'market');
    if (markets.length > 0) {
        lines.push('## Tools by market', '');
        for (const page of markets) {
            lines.push('- [' + page.title + '](' + page.url + '): ' + page.tools.length + ' active tools. ' + oneLine(page.intro[0]));
        }
        lines.push('');
    }
    const useCases = landingPages().filter((page) => page.config.kind === 'use-case');
    if (useCases.length > 0) {
        lines.push('## Tools by use case', '');
        for (const page of useCases) {
            lines.push('- [' + page.title + '](' + page.url + '): ' + page.tools.length + ' active tools. ' + oneLine(page.intro[0]));
        }
        lines.push('');
    }

    lines.push('## Tools by category', '');
    for (const category of CATEGORIES) {
        const members = active
            .filter((tool) => tool.category === category)
            .sort((a, b) => a.name.localeCompare(b.name));
        if (members.length === 0) continue;
        lines.push('### ' + category, '');
        for (const tool of members) lines.push(toolLine(tool));
        lines.push('');
    }

    lines.push('## Optional', '');
    lines.push('- [Sitemap](' + SITE + '/sitemap.xml): every page on the site.');
    lines.push(
        '- [Source code](https://github.com/tgel0/prediction-tools-directory): the open-source repository and tools.json dataset.'
    );
    lines.push('');

    return lines.join('\n');
}

export async function GET() {
    return new Response(buildLlmsTxt(), {
        headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'public, max-age=3600'
        }
    });
}
