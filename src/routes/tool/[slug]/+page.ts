import { error } from '@sveltejs/kit';
import tools from '$lib/data/tools.json';
import { compareLinksFor } from '$lib/data/compare';
import { alternativesLinksFor } from '$lib/data/alternatives';
import { landingLinksFor } from '$lib/data/landing-pages';
import type { PageLoad, EntryGenerator } from './$types';

const clean = (s: string) => s.replace(/\s+/g, ' ').trim();
const trimPunct = (s: string) => clean(s).replace(/[\s.,;:!?—–-]+$/, '');
// Brand comparison ignores the separators a name uses: Polym.trade and
// "Polym Trade" are the same brand, so the copy does not need a second mention.
const brandKey = (s: string) => clean(s).toLowerCase().replace(/[._-]+/g, ' ');
const truncateAtWord = (s: string, max: number) => {
    if (s.length <= max) return s;
    const cut = s.slice(0, max);
    const at = cut.lastIndexOf(' ');
    return trimPunct(at > 20 ? cut.slice(0, at) : cut) + '…';
};

// The tagline is the visible half of the title, so prefer the whole first
// sentence when it is short enough to stay readable. Only fall back to the
// longest complete clause (or a word cut) when the sentence runs long.
const taglineFrom = (s: string) => {
    const firstSentence = trimPunct(clean(s).split(/[.!?](\s|$)/)[0]);
    if (firstSentence.length <= 85) return firstSentence;
    const parts: string[] = [];
    const boundary = /,\s*|:\s*|;\s*|\s+(?:with|and|for|on|that|which)\s+/g;
    let m: RegExpExecArray | null;
    while ((m = boundary.exec(firstSentence)) !== null) {
        parts.push(trimPunct(firstSentence.slice(0, m.index)));
    }
    const fitting = parts.filter((p) => p.length >= 24 && p.length <= 60);
    if (fitting.length) return fitting[fitting.length - 1];
    return truncateAtWord(firstSentence, 60);
};

// Brand-led metadata. A brand query must resolve to this page, not to the
// homepage, so the exact product name leads the title and is guaranteed to
// appear in the description even when the record's copy does not name itself.
function seoFor(tool: { name: string; shortDescription: string; description: string }) {
    const name = clean(tool.name);
    const tagline = taglineFrom(tool.shortDescription || tool.description);
    const description = clean(tool.description);
    const withName = `${name} — ${description}`;
    const key = brandKey(name);
    const brandPattern = new RegExp(
        `(^|[^a-z0-9])${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z0-9]|$)`
    );
    const names = (text: string) => brandPattern.test(brandKey(text));

    // The body lead and the meta description both have to name the product, or a
    // query for the brand has nothing on this page to attach to. Only prefix when
    // the record's own copy does not already do it, so existing intros stay intact.
    const firstHundredWords = description.split(' ').slice(0, 100).join(' ');
    const intro = names(firstHundredWords) ? description : withName;

    const shortened = truncateAtWord(description, 155);
    const seoDescription = names(shortened) ? shortened : truncateAtWord(withName, 155);

    return {
        seoTitle: `${name} — ${tagline} | predictiontools.directory`,
        seoDescription,
        intro
    };
}

export const load: PageLoad = ({ params }) => {
    const tool = tools.find((t) => t.slug === params.slug);

    if (!tool) {
        throw error(404, 'Tool not found');
    }

    const relatedTools = tools
        .filter((t) => t.category === tool.category && t.id !== tool.id)
        .slice(0, 3);

    return {
        tool,
        relatedTools,
        ...seoFor(tool),
        // Driven by `compareWith` on the record: one link per researched pair, so a new
        // pair shows up on both profiles without touching this page.
        compareLinks: compareLinksFor(tool.slug),
        // "X alternatives" pages for this tool, from the editorial alternatives catalogue.
        // Anchor text carries the exact query phrase, which is where these queries land.
        alternativesLinks: alternativesLinksFor(tool.slug),
        // /best/ collections that list this tool, from the same configs that build those pages.
        bestLinks: landingLinksFor(tool.slug)
    };
};

export const entries: EntryGenerator = () => {
    return tools.map((tool) => ({ slug: tool.slug }));
};
