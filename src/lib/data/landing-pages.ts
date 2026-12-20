import toolsData from './tools.json';
import { CATEGORIES, type Tool } from './schema';

// Data-driven landing pages under /best/: one page per market (filtered from each
// tool's supportedMarkets) and per use case (curated slug lists). Every
// count, category breakdown and FAQ answer is computed from tools.json at build
// time, so the pages cannot drift from the directory.

const tools = toolsData as unknown as Tool[];
const toolsBySlug = new Map(tools.map((tool) => [tool.slug, tool]));

export const SITE = 'https://predictiontools.directory';

type MarketPageConfig = {
	kind: 'market';
	slug: string;
	/** Exact supportedMarkets value to match. */
	market: string;
	/** Extra supportedMarkets values that belong to the same venue (e.g. Polymarket US). */
	alsoMarkets?: string[];
	title: string;
	metaTitle: string;
	/** One factual sentence about the venue itself, shown before the generated counts. */
	venueIntro: string;
};

type UseCasePageConfig = {
	kind: 'use-case';
	slug: string;
	title: string;
	metaTitle: string;
	/** One factual sentence describing the use case, shown before the generated count. */
	lead: string;
	toolSlugs: string[];
	/** How the selection was made, shown in the FAQ. */
	selectionNote: string;
};

export type LandingPageConfig = MarketPageConfig | UseCasePageConfig;

export type Faq = { q: string; a: string };

export type ToolGroup = { category: string; tools: Tool[] };

export type LandingPage = {
	config: LandingPageConfig;
	slug: string;
	url: string;
	title: string;
	metaTitle: string;
	metaDescription: string;
	intro: string[];
	tools: Tool[];
	groups: ToolGroup[];
	inactive: Tool[];
	faqs: Faq[];
	related: { href: string; label: string }[];
};

const isActive = (tool: Tool) => tool.status === 'active';

const plural = (n: number, one: string, many = one + 's') => n + ' ' + (n === 1 ? one : many);

const listWords = (items: string[]) =>
	items.length <= 1 ? items.join('') : items.slice(0, -1).join(', ') + ' and ' + items[items.length - 1];

const groupByCategory = (list: Tool[]): ToolGroup[] =>
	CATEGORIES.map((category) => ({
		category,
		tools: list.filter((tool) => tool.category === category).sort((a, b) => a.name.localeCompare(b.name))
	})).filter((group) => group.tools.length > 0);

const pricingBreakdown = (list: Tool[]) => {
	const order = ['Free', 'Freemium', 'Paid', 'Custom'];
	return order
		.map((p) => ({ p, n: list.filter((tool) => tool.pricing === p).length }))
		.filter((x) => x.n > 0)
		.map((x) => x.n + ' ' + x.p.toLowerCase())
		.join(', ');
};

const configs: LandingPageConfig[] = [
	{
		kind: 'market',
		slug: 'polymarket-tools',
		market: 'Polymarket',
		alsoMarkets: ['Polymarket US'],
		title: 'Polymarket Tools',
		metaTitle: 'Best Polymarket Tools: Analytics, Bots, Terminals & APIs',
		venueIntro:
			'Polymarket is a crypto-native prediction market where traders buy and sell shares in the outcome of real-world events.'
	},
	{
		kind: 'market',
		slug: 'kalshi-tools',
		market: 'Kalshi',
		title: 'Kalshi Tools',
		metaTitle: 'Best Kalshi Tools: Analytics, Bots, Terminals & APIs',
		venueIntro:
			'Kalshi is a US prediction market exchange offering event contracts, regulated by the CFTC.'
	},
	{
		kind: 'market',
		slug: 'manifold-tools',
		market: 'Manifold',
		title: 'Manifold Tools',
		metaTitle: 'Manifold Markets Tools in the Directory',
		venueIntro:
			'Manifold is a play-money social prediction market where users create and trade on their own markets.'
	},
	{
		kind: 'use-case',
		slug: 'polymarket-copy-trading-bots',
		title: 'Polymarket Copy-Trading Bots',
		metaTitle: 'Polymarket Copy-Trading Bots and Tools',
		lead: 'Copy-trading tools mirror the trades of other Polymarket traders into your own wallet or account.',
		toolSlugs: ['polycool', 'polyfollow', 'polybot', 'olympus', 'coinpilot', 'polytrackers', 'bravado'],
		selectionNote:
			'A tool is listed here when its own directory listing describes copying or mirroring other Polymarket traders, and it is marked active.'
	},
	{
		kind: 'use-case',
		slug: 'prediction-market-arbitrage-tools',
		title: 'Prediction Market Arbitrage Tools',
		metaTitle: 'Prediction Market Arbitrage Tools and Scanners',
		lead: 'Arbitrage tools look for price differences on the same or related events across prediction market venues, or between prediction markets and sportsbooks.',
		toolSlugs: [
			'prediction-hunt',
			'arbbets',
			'oddpool',
			'mktgap',
			'arblense',
			'spreadcore',
			'dozor',
			'arbprediction',
			'oxygendelta',
			'arbtrader',
			'oracle3',
			'predictefy',
			'dissonance'
		],
		selectionNote:
			'A tool is listed here when its own directory listing describes arbitrage, arbitrage scanning or alerts, or fee-adjusted price gaps between venues, and it is marked active.'
	},
	{
		kind: 'use-case',
		slug: 'whale-insider-trackers',
		title: 'Whale & Insider Trackers',
		metaTitle: 'Prediction Market Whale and Insider Trackers',
		lead: 'Whale and insider trackers follow large trades, unusual activity and the wallets behind them on prediction markets.',
		toolSlugs: [
			'polysights',
			'polyalert',
			'prediedge',
			'polytrace',
			'orcalayer',
			'0xinsider',
			'prognosx',
			'virgil',
			'polytrackers',
			'polypulse',
			'probping',
			'polymarket-analytics',
			'unusual-predictions'
		],
		selectionNote:
			'A tool is listed here when its own directory listing describes tracking whale trades, large positions, unusual activity or insider-sized trades, and it is marked active.'
	},
	{
		kind: 'use-case',
		slug: 'prediction-market-aggregators',
		title: 'Prediction Market Aggregators',
		metaTitle: 'Prediction Market Aggregators: Compare Odds Across Venues',
		lead: 'Prediction market aggregators pull the same events from several venues, such as Polymarket and Kalshi, into one place, so you can compare odds, combine prices or trade across venues from a single interface or API.',
		toolSlugs: [
			'prediction-hunt',
			'oddpool',
			'your-prediction-edge',
			'predictpal',
			'predxy',
			'thetradefox',
			'cobot',
			'predictefy',
			'pmxt',
			'synpath'
		],
		selectionNote:
			'A tool is listed here when its own directory listing describes combining markets, odds or order routing from more than one prediction market venue into a single view, interface or API, and it is marked active.'
	},
	{
		kind: 'use-case',
		slug: 'polymarket-api-data-tools',
		title: 'Polymarket API & Data Tools',
		metaTitle: 'Polymarket API, SDK and Historical Data Tools',
		lead: 'API and data tools give developers programmatic access to Polymarket markets, trades, order books or wallet data, or publish Polymarket datasets and SDKs.',
		toolSlugs: [
			'goldsky',
			'polyorderbooks',
			'kalshi-eye',
			'outcometick',
			'polyrouter',
			'pmxt',
			'predictefy',
			'eloedge',
			'jon-becker-prediction-market-analysis',
			'polyedge',
			'orcalayer',
			'pmwallets',
			'nautilustrader'
		],
		selectionNote:
			'A tool is listed here when its own directory listing describes an API, SDK, data indexer, dataset or historical data covering Polymarket, and it is marked active.'
	}
];

export const landingPageConfigs = () => configs;

const marketMembers = (config: MarketPageConfig) => {
	const wanted = [config.market, ...(config.alsoMarkets ?? [])];
	return tools.filter((tool) => (tool.supportedMarkets ?? []).some((m) => wanted.includes(m)));
};

function buildMarketPage(config: MarketPageConfig): LandingPage {
	const members = marketMembers(config);
	const active = members.filter(isActive);
	const inactive = members.filter((tool) => !isActive(tool));
	const groups = groupByCategory(active);
	const name = config.market;

	const alsoOnly = (config.alsoMarkets ?? []).length
		? active.filter(
				(tool) =>
					!(tool.supportedMarkets ?? []).includes(config.market) &&
					(tool.supportedMarkets ?? []).some((m) => config.alsoMarkets!.includes(m))
			)
		: [];

	const intro = [
		config.venueIntro +
			' predictiontools.directory lists ' +
			plural(members.length, 'tool') +
			' that support ' +
			name +
			(config.alsoMarkets?.length ? ' or ' + config.alsoMarkets.join(' or ') : '') +
			'; ' +
			active.length +
			' of them ' +
			(active.length === 1 ? 'is' : 'are') +
			' currently marked active, and those are shown below, grouped by category.'
	];
	if (alsoOnly.length > 0) {
		intro.push(
			(alsoOnly.length === 1 ? '1 of the active tools lists ' : alsoOnly.length + ' of the active tools list ') +
				' ' +
				config.alsoMarkets!.join(' or ') +
				' but not ' +
				name +
				' itself: ' +
				listWords(alsoOnly.map((t) => t.name)) +
				'.'
		);
	}

	const categoryText = groups
		.map((g) => g.tools.length + ' in ' + g.category)
		.join(', ');
	const multi = active.filter((tool) => (tool.supportedMarkets ?? []).length > 1);
	const pricing = pricingBreakdown(active);

	const faqs: Faq[] = [
		{
			q: 'How many ' + name + ' tools are in the directory?',
			a:
				'The directory lists ' +
				plural(members.length, 'tool') +
				' that support ' +
				name +
				(config.alsoMarkets?.length ? ' or ' + config.alsoMarkets.join(' or ') : '') +
				'. ' +
				active.length +
				' are marked active' +
				(inactive.length > 0
					? '; the other ' +
						inactive.length +
						' are marked inactive, shut down or acquired and are listed separately at the bottom of this page.'
					: '.')
		},
		{
			q: 'What kinds of ' + name + ' tools are there?',
			a:
				'By category, the ' +
				active.length +
				' active ' +
				name +
				' tools break down as follows: ' +
				categoryText +
				'.'
		}
	];
	if (multi.length > 0) {
		faqs.push({
			q: 'Do these tools only work with ' + name + '?',
			a:
				'Not all of them. ' +
				multi.length +
				' of the ' +
				active.length +
				' active tools on this page also ' +
				(multi.length === 1 ? 'lists' : 'list') +
				' at least one other venue in ' +
				(multi.length === 1 ? 'its' : 'their') +
				' supported markets, so ' +
				(multi.length === 1 ? 'it works' : 'they work') +
				' across several prediction markets.'
		});
	}
	if (pricing) {
		faqs.push({
			q: 'Are ' + name + ' tools free?',
			a:
				'It varies. By the pricing label in each listing, the active tools on this page are: ' +
				pricing +
				'. Check each tool page and the tool\'s own site for current plans.'
		});
	}
	faqs.push({
		q: 'How is this list kept up to date?',
		a:
			'The page is generated from the directory\'s public tools.json dataset, so a tool appears here when its listing names ' +
			name +
			' among its supported markets and is marked active. You can suggest a missing tool or a correction on the submit page.'
	});

	return {
		config,
		slug: config.slug,
		url: SITE + '/best/' + config.slug,
		title: config.title,
		metaTitle: config.metaTitle,
		metaDescription:
			active.length +
			' active ' +
			name +
			' tools on predictiontools.directory: ' +
			groups.map((g) => g.category).slice(0, 4).join(', ') +
			(groups.length > 4 ? ' and more' : '') +
			', grouped by category.',
		intro,
		tools: active,
		groups,
		inactive: inactive.sort((a, b) => a.name.localeCompare(b.name)),
		faqs,
		related: []
	};
}

function buildUseCasePage(config: UseCasePageConfig): LandingPage {
	const missing = config.toolSlugs.filter((slug) => !toolsBySlug.has(slug));
	if (missing.length > 0) {
		throw new Error('Landing page ' + config.slug + ' references missing tools: ' + missing.join(', '));
	}
	const duplicates = config.toolSlugs.filter((slug, i) => config.toolSlugs.indexOf(slug) !== i);
	if (duplicates.length > 0) {
		throw new Error('Landing page ' + config.slug + ' lists tools twice: ' + duplicates.join(', '));
	}
	const members = config.toolSlugs.map((slug) => toolsBySlug.get(slug)!);
	const active = members.filter(isActive);
	// A curated tool that is no longer active drops out of the cards; the sitemap and
	// llms.txt checks below do not depend on it, and the build log names it.
	const inactive = members.filter((tool) => !isActive(tool));
	if (inactive.length > 0) {
		console.warn(
			'Landing page ' + config.slug + ' skips non-active tools: ' + inactive.map((t) => t.slug + ' (' + t.status + ')').join(', ')
		);
	}
	const groups = groupByCategory(active);
	const pricing = pricingBreakdown(active);
	const markets = [...new Set(active.flatMap((tool) => tool.supportedMarkets ?? []))].sort();

	const faqs: Faq[] = [
		{
			q: 'How many tools are on this page?',
			a:
				'This page lists ' +
				plural(active.length, 'active tool') +
				' from the directory, across ' +
				plural(groups.length, 'category', 'categories') +
				': ' +
				groups.map((g) => g.tools.length + ' in ' + g.category).join(', ') +
				'.'
		},
		{
			q: 'How were these tools chosen?',
			a: config.selectionNote + ' The selection is reviewed by hand; it is not an automatic ranking.'
		}
	];
	if (markets.length > 0) {
		faqs.push({
			q: 'Which prediction markets do these tools cover?',
			a:
				'Across the listings on this page, the supported markets named are: ' +
				listWords(markets) +
				'. Each tool page lists the venues that tool supports.'
		});
	}
	if (pricing) {
		faqs.push({
			q: 'Are these tools free?',
			a:
				'It varies. By the pricing label in each listing, the tools on this page are: ' +
				pricing +
				'. Check each tool page and the tool\'s own site for current plans.'
		});
	}
	faqs.push({
		q: 'How can I suggest a tool for this page?',
		a: 'Suggest a missing tool or a correction on the submit page, or open an issue in the open-source repository on GitHub.'
	});

	return {
		config,
		slug: config.slug,
		url: SITE + '/best/' + config.slug,
		title: config.title,
		metaTitle: config.metaTitle,
		metaDescription:
			active.length +
			' ' +
			config.title.replace(' & ', ' and ') +
			' on predictiontools.directory: ' +
			groups.map((g) => g.category).slice(0, 4).join(', ') +
			(groups.length > 4 ? ' and more' : '') +
			', grouped by category.',
		intro: [
			config.lead +
				' predictiontools.directory lists ' +
				plural(active.length, 'active tool') +
				' for this use case, grouped by category below.'
		],
		tools: active,
		groups,
		inactive: [],
		faqs,
		related: []
	};
}

export const landingPages = (): LandingPage[] => {
	const pages = configs.map((config) =>
		config.kind === 'market' ? buildMarketPage(config) : buildUseCasePage(config)
	);
	for (const page of pages) {
		page.related = pages
			.filter((other) => other.slug !== page.slug)
			.map((other) => ({ href: '/best/' + other.slug, label: other.title }));
	}
	return pages;
};

export const landingPage = (slug: string): LandingPage | undefined =>
	landingPages().find((page) => page.slug === slug);

/** The /best/ pages whose tool cards include this tool (active members only), for links from tool pages. */
export const landingLinksFor = (toolSlug: string): { href: string; label: string }[] =>
	landingPages()
		.filter((page) => page.tools.some((tool) => tool.slug === toolSlug))
		.map((page) => ({ href: '/best/' + page.slug, label: page.title }));
