<script lang="ts">
  import { CUSTOM_INDEX_EDITION, CUSTOM_INDEX_NEXT_REVIEW } from '$lib/data/best-of';

  // This page is a dated edition of its own (the index-market edition, not the platforms one).
  // Bump CUSTOM_INDEX_EDITION in src/lib/data/best-of.ts and LAST_UPDATED together, and re-read
  // every source below. The home page label reads the same constant.
  const EDITION = CUSTOM_INDEX_EDITION;
  const LAST_UPDATED = '2026-12-05';
  const NEXT_REVIEW = CUSTOM_INDEX_NEXT_REVIEW;

  type Source = {
    id: string;
    short: string;
    label: string;
    url: string;
    date: string;
    note?: string;
  };

  // Every claim below traces to one of these. The date is when we read it; where the source
  // publishes its own effective date or version, that is noted separately.
  const sources: Source[] = [
    {
      id: 'adj-indices',
      short: 'Adjacent index catalogue',
      label: 'Adjacent — all indices (live catalogue)',
      url: 'https://adjacent.markets/indices',
      date: '2026-12-05',
      note: 'Catalogue listed 165 index pages, a handful of them flagged "halted" (US House and Senate splits by venue, mayoral, some battleground sets).'
    },
    {
      id: 'adj-methodology',
      short: 'Adjacent methodology',
      label: 'Adjacent — prediction market index methodology',
      url: 'https://adjacent.markets/methodology',
      date: '2026-12-05',
      note: 'States the universe comes from Kalshi and Polymarket, that stale or thin markets are filtered each cycle, that each index has a methodology document with a version number and effective date, and that a level is published every 15 minutes.'
    },
    {
      id: 'adj-pricing',
      short: 'Adjacent API pricing',
      label: 'Adjacent API — pricing and plan limits',
      url: 'https://docs.adjacent.markets/pricing',
      date: '2026-12-05',
      note: 'Free $0 (public API and MCP, 15-minute delayed, 400 requests/10 seconds burst and 480/minute sustained per IP), Pro $50/month (5 seats, realtime data and the live websocket), Premium $250/month (10 seats, higher throughput). Neither plan permits redistribution or use in a financial product; the index builder and ratings data are not included in these v1 plans, and custom use goes through sales.'
    },
    {
      id: 'adj-api',
      short: 'Adjacent API docs',
      label: 'Adjacent API — documentation index',
      url: 'https://docs.adjacent.markets/llms.txt',
      date: '2026-12-05',
      note: 'Endpoints for listing indices, index details, constituents, holdings history, price history, candles, correlation matrices and official daily values; public tier is CORS-open and needs no key. MCP server at mcp.adjacent.markets/mcp.'
    },
    {
      id: 'pv-builder',
      short: 'Polyvaults index builder',
      label: 'Polyvaults docs — Custom Index Builder',
      url: 'https://docs.polyvaults.ai/4.-product-surfaces/4.1.-custom-index-builder',
      date: '2026-12-05',
      note: 'Describe an outcome, the AI curator screens Polymarket, selects markets and sides, suggests weights and explains each leg; supports private indexes, public indexes and forks.'
    },
    {
      id: 'pv-vault',
      short: 'Polyvaults vault model',
      label: 'Polyvaults docs — Vault-Backed Indexes',
      url: 'https://docs.polyvaults.ai/4.-product-surfaces/4.3.-vault-backed-indexes',
      date: '2026-12-05'
    },
    {
      id: 'pv-live',
      short: 'Polyvaults live indexes',
      label: 'Polyvaults docs — Live Indexes',
      url: 'https://docs.polyvaults.ai/5.-strategy-and-index-types/5.2.-live-indexes',
      date: '2026-12-05',
      note: 'Live set includes BTC, ETH and oil bullish/bearish indexes, a TACO index and a FIFA World Cup index; docs describe the shift from platform-authored strategies to user-created and forked baskets.'
    },
    {
      id: 'pv-fee',
      short: 'Polyvaults performance fee',
      label: 'Polyvaults docs — Performance Fee',
      url: 'https://docs.polyvaults.ai/6.-fee-structure/6.1.-performance-fee',
      date: '2026-12-05',
      note: 'States a 5% fee on net profit, charged through redemption and settlement, and no fee on a losing position.'
    },
    {
      id: 'pv-other-fees',
      short: 'Polyvaults other fees',
      label: 'Polyvaults docs — Other Fees',
      url: 'https://docs.polyvaults.ai/6.-fee-structure/6.2.-other-fees',
      date: '2026-12-05',
      note: 'No management, deposit or withdrawal fees charged by Polyvaults; third-party costs are a 0.01% Uniswap pool fee plus ~0.1% slippage if USDC must be swapped to USDC.e, bridge fees on cross-chain withdrawals, and the Polymarket spread.'
    },
    {
      id: 'pv-geo',
      short: 'Polyvaults geo-restrictions',
      label: 'Polyvaults docs — Geographic & Regulatory Risk',
      url: 'https://docs.polyvaults.ai/10.-risk-disclosure/10.5.-geographic-and-regulatory-risk',
      date: '2026-12-05',
      note: 'Fully blocked: United States, United Kingdom, Germany, France, Italy, Netherlands, Belgium, Australia, Russia, Belarus, Cuba, Iran, Iraq, North Korea, Lebanon, Libya, Myanmar, Nicaragua, Syria, Yemen, Venezuela, Zimbabwe, Somalia, South Sudan, Sudan, Burundi, Central African Republic, Congo/Kinshasa, Ethiopia, United States Minor Outlying Islands. Close-only: Poland, Singapore, South Korea, Thailand, Taiwan. Also blocked: Ontario, Crimea, Donetsk, Luhansk.'
    },
    {
      id: 'edje',
      short: 'EDJE institutional',
      label: 'EDJE — Enterprise / institutional data feed',
      url: 'https://getedje.com/institutional',
      date: '2026-12-05',
      note: 'Tiers read on 2026-12-05: Research $5,000 (live edge feed over REST + WebSocket, all six composite indices, 7-day history, 1 seat), Desk $20,000 (adds full historical API from inception, whale wallet flow, retrain diagnostics, custom indices, 5 seats), Institutional $50,000+ (custom index construction, private signal development, branded dashboards, co-authored methodology). The page shows tier prices without a billing period. Six published composites: EDJE-ECI, MRX, CLT, SPA, CRC, SNT at a 60-second cadence. Feed covers Kalshi, Polymarket, ProphetX, Novig and Robinhood, on a 47-source reconciliation pipeline. FAQ: "EDJE Enterprise is a data feed, not a brokerage."'
    },
    {
      id: 'goldsky-pricing',
      short: 'Goldsky pricing',
      label: 'Goldsky — pricing',
      url: 'https://goldsky.com/pricing',
      date: '2026-12-05',
      note: 'Starter includes $100 of free credits; Scale is usage-based; Enterprise adds bespoke indexing solutions and customised caching. Pricing is per worker hour plus stored entities/events, not per index.'
    },
    {
      id: 'goldsky-poly',
      short: 'Goldsky Polymarket docs',
      label: 'Goldsky docs — Indexing Polymarket',
      url: 'https://docs.goldsky.com/chains/polymarket',
      date: '2026-12-05',
      note: 'Turbo pipelines stream historical and real-time Polymarket data into your own infrastructure; Feeds serves a REST API over activity, positions and related datasets. Docs flag Polymarket Protocol V2 contracts, so pipeline schemas may need an update.'
    },
    {
      id: 'pm-api',
      short: 'Polymarket API docs',
      label: 'Polymarket Documentation — APIs (Gamma, CLOB, Data API)',
      url: 'https://docs.polymarket.com/',
      date: '2026-12-05'
    },
    {
      id: 'kalshi-api',
      short: 'Kalshi API docs',
      label: 'Kalshi — API documentation (REST, WebSocket, FIX)',
      url: 'https://docs.kalshi.com/',
      date: '2026-12-05'
    },
    {
      id: 'orcalayer',
      short: 'OrcaLayer pricing',
      label: 'OrcaLayer — Polymarket data layer',
      url: 'https://orcalayer.com',
      date: '2026-12-05',
      note: 'Read-only analytics over 1.5bn+ indexed fills; Premium $19.99/month adds the developer API at 600 requests/minute. Useful for wallet and flow inputs, not for index publication.'
    }
  ];

  const src = Object.fromEntries(sources.map((s) => [s.id, s])) as Record<string, Source>;

  type Option = {
    key: string;
    name: string;
    // Where a reader can actually go. Directory members link to their profile; the rest
    // link straight out, because inventing a /tool/ route for a non-member would 404.
    href: string;
    hrefLabel: string;
    external?: boolean;
    kind: string;
    bestFor: string;
    capability: string;
    api: string;
    pricing: string;
    coverage: string;
    watchOut: string;
    sources: string[];
  };

  // Ordered by how much of the job the provider does for you: calculation and execution,
  // then calculation only, then a bespoke institutional feed, then the components.
  const options: Option[] = [
    {
      key: 'adjacent',
      name: 'Adjacent',
      href: '/tool/adjacent-news',
      hrefLabel: 'FULL PROFILE',
      kind: 'Index provider (published methodology)',
      bestFor: 'Anyone who needs a benchmark they can cite: a level with a method behind it, a documented universe, and an audit trail.',
      capability:
        'Publishes 165 index pages, some halted, each under its own methodology document with a version number and effective date. Universe comes from Kalshi and Polymarket; stale and thin markets are filtered each cycle; weights follow a stated rule; levels are published every 15 minutes. Political indices use a 50–150 scale where 100 is a 50/50 race, so value − 50 is the implied probability.',
      api: 'Yes. CORS-open public JSON API with no key at 15-minute delay, plus an MCP server. Endpoints cover index lists, details, constituents, holdings history, price history, candles, correlation matrices and official daily values.',
      pricing:
        'Free public tier; Pro $50/month; Premium $250/month, with the live websocket included on both paid plans. The index builder is not part of those self-serve plans — the pricing page lists it alongside ratings data as excluded and routes custom work to sales. No plan permits redistribution or use in a financial product.',
      coverage: 'Kalshi and Polymarket, drawn from the same methodology document for every index.',
      watchOut:
        'You are licensing a level, not buying a basket. If you need to hold the exposure, the index is an input to your own execution, not the product.',
      sources: ['adj-indices', 'adj-methodology', 'adj-pricing', 'adj-api']
    },
    {
      key: 'polyvaults',
      name: 'Polyvaults',
      href: 'https://polyvaults.ai',
      hrefLabel: 'polyvaults.ai',
      external: true,
      kind: 'Self-serve custom index builder',
      bestFor: 'Someone with a thesis in plain language who wants to turn it into a weighted basket, and possibly hold it.',
      capability:
        'The only self-serve builder found. You describe the outcome you want exposure to; an AI curator screens Polymarket, selects markets and sides, proposes weights and explains each leg. Indexes can be private, public, or a fork of an existing one, and a saved index is a reusable object rather than a one-off order ticket.',
      api: 'No public API documented. The surfaces are the app, the index marketplace and the AI curator; agent access is described as a roadmap item, not a shipped interface.',
      pricing:
        '5% of net profit, charged at redemption and settlement, nothing on a losing position. No management, deposit or withdrawal fees. Third-party costs: 0.01% Uniswap pool fee plus about 0.1% slippage when USDC has to become USDC.e, bridge fees on cross-chain withdrawals, and the Polymarket spread.',
      coverage:
        'Polymarket only, on Polygon, in USDC. Live examples are BTC, ETH and oil bullish/bearish indexes, a TACO index and a FIFA World Cup index.',
      watchOut:
        'Access is the first filter, not the fee: the United States, United Kingdom, Germany, France, Italy, Netherlands, Belgium and Australia are fully blocked, and Poland, Singapore, South Korea, Thailand and Taiwan are close-only. Its own risk pages cover market, AI/strategy and settlement/liquidity risk.',
      sources: ['pv-builder', 'pv-vault', 'pv-live', 'pv-fee', 'pv-other-fees', 'pv-geo']
    },
    {
      key: 'edje',
      name: 'EDJE',
      href: 'https://getedje.com/institutional',
      hrefLabel: 'getedje.com',
      external: true,
      kind: 'Institutional data feed with bespoke indices',
      bestFor: 'A desk that wants branded indices and a reconciliation feed across several US-legal venues, with a contract behind it.',
      capability:
        'Publishes six composite indices — EDJE-ECI, MRX, CLT, SPA, CRC and SNT — at a 60-second cadence with full constituent breakdowns, built from a 47-source reconciliation pipeline across five US-legal exchanges. Custom indices start on the Desk tier; the Institutional tier adds custom index construction, private signal development, branded dashboards and co-authored methodology papers.',
      api: 'Yes, as a licensed feed: the live edge feed runs over REST and WebSocket (sub-second WebSocket for edge changes, 60-second REST cache for composite levels), full tick-level history from inception starts on the Desk tier, and the upper tiers get dedicated onboarding and a custom schema.',
      pricing:
        'Research $5,000; Desk $20,000 with custom indices; Institutional $50,000+. The page shows tier prices without a billing period, so confirm the term before budgeting.',
      coverage:
        'Five US-legal exchanges: Kalshi, Polymarket, ProphetX, Novig and Robinhood. It is a data feed, not a brokerage — you execute on your own venue accounts.',
      watchOut:
        'Custom indices start on the $20,000 Desk tier and the feed is priced like infrastructure. For a single research index this is over-specified; the six published composites are the cheaper entry point.',
      sources: ['edje']
    },
    {
      key: 'diy',
      name: 'Venue APIs + indexing',
      href: '/category/infrastructure-apis',
      hrefLabel: 'INFRASTRUCTURE & APIS',
      kind: 'Build it yourself',
      bestFor: 'A team that wants full control of universe, weights, rebalancing and publication, and is willing to run the pipeline.',
      capability:
        'You choose constituents, map prices to probabilities, set the weighting rule and the rebalancing schedule, and publish the level. Nothing is predefined, which is the point and the cost: no methodology review, no third-party citation, and every edge case — resolved markets, voided legs, stale quotes — is yours to handle.',
      api: 'Full access at the source. Kalshi documents REST, WebSocket and FIX; Polymarket documents a Gamma API for events and metadata, a CLOB API for books and orders, and a Data API for positions and activity. Goldsky adds Turbo pipelines and a Feeds REST API for Polymarket on-chain data; OrcaLayer adds wallet and flow data through a paid API tier.',
      pricing:
        'Venue APIs are free to read. Goldsky: Starter with $100 of free credits, then usage-based (worker hours plus stored entities and events), Enterprise for bespoke indexing. OrcaLayer: free core, Premium $19.99/month for the API at 600 requests/minute. Your own compute and on-call time are the real cost.',
      coverage: 'Whatever you connect: Kalshi, Polymarket, or both, plus any venue with a documented API.',
      watchOut:
        'Goldsky\'s docs flag Polymarket Protocol V2 contracts, so pipeline schemas and any price history you keep need verifying after a venue migration. A self-built index also carries no external audit trail unless you publish the method yourself.',
      sources: ['kalshi-api', 'pm-api', 'goldsky-poly', 'goldsky-pricing', 'orcalayer']
    }
  ];
</script>

<svelte:head>
  <title>Best custom index creation services for prediction markets (2026)</title>
  <meta
    name="description"
    content="Four routes to a custom prediction-market index: Adjacent, Polyvaults, EDJE, or build it yourself. Compared on method, API, price and coverage, checked 2026-12-05."
  />
  <link rel="canonical" href="https://predictiontools.directory/best/custom-index-creation-tools" />

  <!-- Open Graph -->
  <meta property="og:type" content="article" />
  <meta property="og:title" content="Best custom index creation services for prediction markets — {EDITION}" />
  <meta
    property="og:description"
    content="One index provider, one self-serve builder, one institutional feed, and the APIs to build it yourself — with the pricing, coverage and access restrictions in the same table."
  />
  <meta property="og:url" content="https://predictiontools.directory/best/custom-index-creation-tools" />
  <meta property="og:image" content="https://predictiontools.directory/og-image.png" />
  <meta property="og:site_name" content="predictiontools.directory" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@predictiontools" />
  <meta name="twitter:title" content="Best custom index creation services for prediction markets" />
  <meta
    name="twitter:description"
    content="Calculating an index and holding one are different products. Here is who does which, at what price, in which countries."
  />
  <meta name="twitter:image" content="https://predictiontools.directory/og-image.png" />

  <!-- JSON-LD -->
  {@html `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Best custom index creation services for prediction markets — ' + EDITION,
    url: 'https://predictiontools.directory/best/custom-index-creation-tools',
    description:
      'A dated comparison of the ways to create a custom prediction-market index: a published index provider, a self-serve basket builder, an institutional feed, and building from venue APIs.',
    datePublished: '2026-12-05',
    dateModified: LAST_UPDATED,
    author: {
      '@type': 'Organization',
      name: 'predictiontools.directory',
      url: 'https://predictiontools.directory'
    },
    about: [
      { '@type': 'SoftwareApplication', name: 'Adjacent', applicationCategory: 'FinancialDataProvider', url: 'https://adjacent.markets' },
      { '@type': 'SoftwareApplication', name: 'Polyvaults', applicationCategory: 'FinanceApplication', url: 'https://polyvaults.ai' },
      { '@type': 'SoftwareApplication', name: 'EDJE', applicationCategory: 'FinancialDataProvider', url: 'https://getedje.com' }
    ]
  })}</script>`}
</svelte:head>

<div class="max-w-6xl mx-auto">
  <!-- Breadcrumb -->
  <nav class="flex mb-8 font-mono text-xs sm:text-sm tracking-tight" aria-label="Breadcrumb">
    <ol class="flex items-center space-x-2 text-dim-gray">
      <li><a href="/" class="hover:text-white transition-colors uppercase">HOME</a></li>
      <li class="flex items-center space-x-2">
        <span>/</span>
        <span class="text-gray-500 uppercase">BEST</span>
      </li>
      <li class="flex items-center space-x-2">
        <span>/</span>
        <span class="text-white uppercase">CUSTOM INDEX CREATION</span>
      </li>
    </ol>
  </nav>

  <!-- Hero -->
  <header class="space-y-5 py-6 mb-8 border-b border-terminal-slate pb-8">
    <h1 class="text-3xl sm:text-5xl font-black font-sans tracking-tighter text-white uppercase leading-tight">
      Best custom index<br />
      <span class="text-neon-green">creation services</span>
      <span class="text-gray-500 text-2xl sm:text-3xl align-middle ml-3">— {EDITION}</span>
    </h1>
    <p class="text-lg text-gray-300 max-w-3xl font-mono leading-relaxed">
      This is the short list of top providers of custom index creation in prediction markets: the
      routes we could verify, with what each one actually sells. "Build a custom index on prediction
      markets" is two jobs wearing one name — calculating a level someone else will trust, and holding
      a basket of legs — and only one route here sells the first as a product. Below is which route
      does which, what it costs, which venues it covers and which countries it refuses. Every claim
      links to the page we read.
    </p>
    <div class="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-gray-500">
      <span class="text-neon-green uppercase tracking-wider">Last updated {LAST_UPDATED}</span>
      <span class="text-terminal-slate">|</span>
      <span>Edition: {EDITION}</span>
      <span class="text-terminal-slate">|</span>
      <span>{sources.length} sources, listed at the bottom</span>
    </div>
  </header>

  <!-- Quick answer -->
  <section class="mb-12" aria-labelledby="quick-answer">
    <h2 id="quick-answer" class="text-2xl font-black text-white uppercase tracking-tight mb-3 flex items-center">
      <span class="text-neon-green mr-2">→</span> The short answer
    </h2>
    <div class="border border-terminal-slate bg-terminal-dark p-6 font-mono text-sm text-gray-300 leading-relaxed space-y-3">
      <p>
        <span class="text-white font-bold">Need an index level you can cite, chart or license?</span>
        Adjacent is the only provider here that publishes per-index methodology with a version and
        effective date, and serves it over a keyless public API.
        <a href="/tool/adjacent-news" class="text-neon-green underline decoration-dotted underline-offset-2 hover:text-white transition-colors">Profile →</a>
      </p>
      <p>
        <span class="text-white font-bold">Want to define your own basket and hold it?</span>
        Polyvaults is the only self-serve builder we found: describe a thesis, get an AI-curated set
        of Polymarket legs and weights, keep or fork it. Cost is 5% of profit — but the US, UK,
        Germany, France, Italy, Netherlands, Belgium and Australia are blocked outright.
      </p>
      <p>
        <span class="text-white font-bold">Institutional desk that wants branded indices?</span>
        EDJE licenses composite indices on a feed whose tiers run from $5,000 to $50,000+, with custom
        indices, white-label dashboards and co-authored methodology on the Desk and Institutional tiers.
      </p>
      <p>
        <span class="text-white font-bold">Want full control of universe, weights and publication?</span>
        Build it: Kalshi and Polymarket document their APIs, and Goldsky will stream the on-chain
        side into your own database. More work, no licence, no coverage gap.
      </p>
    </div>
  </section>

  <!-- What the phrase means -->
  <section class="mb-12" aria-labelledby="meaning">
    <h2 id="meaning" class="text-2xl font-black text-white uppercase tracking-tight mb-3 flex items-center">
      <span class="text-neon-green mr-2">⊞</span> What "custom index creation" actually means
    </h2>
    <div class="border-l-2 border-neon-green pl-5 space-y-4 font-mono text-sm text-gray-300 leading-relaxed">
      <p>
        An index over prediction markets is a weighted average of contract prices read as
        probabilities. Strip the branding and the calculation is one line:
      </p>
      <p class="text-neon-green text-base">level = Σ (price<sub>i</sub> × weight<sub>i</sub>) over the constituents</p>
      <p>
        Everything hard sits around that line. Which markets are eligible, whether a price is a mid
        or a last trade, what happens to a leg that resolves mid-month, whether a thin quote is
        thrown out, how often weights reset, and whether the number is quoted on a probability scale
        or rebased to 100. An index is a methodology plus a published number, not a spreadsheet.
      </p>
      <p>
        <span class="text-white">Execution is a separate product.</span> A provider can calculate a
        level without ever holding the legs, and a builder can hold a basket without publishing a
        citable methodology. The table below separates the two, because the search phrase does not.
      </p>
    </div>
  </section>

  <!-- Comparison table -->
  <section class="mb-12" aria-labelledby="table">
    <h2 id="table" class="text-2xl font-black text-white uppercase tracking-tight mb-3 flex items-center">
      <span class="text-neon-green mr-2">⊞</span> The comparison
    </h2>
    <p class="text-gray-400 font-mono text-sm leading-relaxed mb-6">
      Prices are as published on 2026-12-05. "Coverage" means the venues whose contracts can appear
      in the index, not the venues you can trade on.
    </p>

    <div class="bg-terminal-dark border border-terminal-slate overflow-x-auto">
      <table class="w-full text-sm font-mono">
        <thead>
          <tr class="border-b border-terminal-slate">
            <th class="text-left px-5 py-3 text-gray-500 uppercase tracking-wider text-xs w-44">Option</th>
            <th class="text-left px-5 py-3 text-gray-500 uppercase tracking-wider text-xs">Index creation</th>
            <th class="text-left px-5 py-3 text-gray-500 uppercase tracking-wider text-xs">API / data access</th>
            <th class="text-left px-5 py-3 text-gray-500 uppercase tracking-wider text-xs">Pricing</th>
            <th class="text-left px-5 py-3 text-gray-500 uppercase tracking-wider text-xs">Coverage</th>
          </tr>
        </thead>
        <tbody>
          {#each options as option, i}
            <tr class="border-b border-terminal-slate/50 {i % 2 === 0 ? 'bg-terminal-black/30' : ''} align-top">
              <td class="px-5 py-4">
                {#if option.external}
                  <a href={option.href} target="_blank" rel="noopener noreferrer" class="text-white font-bold hover:text-neon-green transition-colors">
                    {option.name}
                  </a>
                {:else}
                  <a href={option.href} class="text-white font-bold hover:text-neon-green transition-colors">
                    {option.name}
                  </a>
                {/if}
                <div class="text-gray-500 text-xs mt-1">{option.kind}</div>
              </td>
              <td class="px-5 py-4 text-gray-300 text-xs leading-relaxed">
                <p>{option.capability}</p>
                <div class="flex flex-wrap gap-x-3 gap-y-1 mt-2">
                  {#each option.sources as id}
                    <a href={src[id].url} target="_blank" rel="noopener noreferrer"
                      class="text-neon-blue hover:text-white underline decoration-dotted underline-offset-2 text-xs"
                      >{src[id].short} ({src[id].date})</a>
                  {/each}
                </div>
              </td>
              <td class="px-5 py-4 text-gray-300 text-xs leading-relaxed">{option.api}</td>
              <td class="px-5 py-4 text-gray-300 text-xs leading-relaxed">{option.pricing}</td>
              <td class="px-5 py-4 text-gray-300 text-xs leading-relaxed">{option.coverage}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </section>

  <!-- Per-option detail -->
  <section class="mb-12" aria-labelledby="detail">
    <div class="border-b border-terminal-slate pb-4 mb-6">
      <h2 id="detail" class="text-xl font-black text-white uppercase tracking-tight flex items-center">
        <span class="text-neon-green mr-2">#</span> What each option is actually for
      </h2>
      <p class="text-gray-500 font-mono text-xs mt-2">
        Written as audience fit, not as a score. Two of these four are not in the directory yet; they
        link straight out.
      </p>
    </div>

    <div class="space-y-5">
      {#each options as option}
        <div class="border border-terminal-slate bg-terminal-dark p-6">
          <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-3">
            <h3 class="text-2xl font-black uppercase tracking-tight text-white">{option.name}</h3>
            <span class="text-xs font-mono text-gray-500 uppercase tracking-wider">{option.kind}</span>
          </div>
          <p class="text-gray-300 font-mono text-sm leading-relaxed mb-3">
            <span class="text-neon-green uppercase text-xs tracking-wider mr-2">Best for</span>{option.bestFor}
          </p>
          <p class="text-gray-400 font-mono text-sm leading-relaxed mb-3">
            <span class="text-gray-500 uppercase text-xs tracking-wider mr-2">Watch out</span>{option.watchOut}
          </p>
          <div class="flex flex-wrap gap-3 pt-2">
            <a
              href={option.href}
              target={option.external ? '_blank' : '_self'}
              rel={option.external ? 'noopener noreferrer' : ''}
              class="inline-flex items-center justify-center px-4 py-2 border border-terminal-slate text-gray-400 hover:border-white hover:text-white transition-colors font-mono text-xs uppercase"
            >
              {option.hrefLabel}
            </a>
          </div>
        </div>
      {/each}
    </div>
  </section>

  <!-- How to choose -->
  <section class="mb-12" aria-labelledby="how-to-choose">
    <h2 id="how-to-choose" class="text-2xl font-black text-white uppercase tracking-tight mb-3 flex items-center">
      <span class="text-neon-green mr-2">→</span> How to choose, in the order that matters
    </h2>
    <div class="border border-terminal-slate bg-terminal-dark p-6">
      <ol class="space-y-4 text-gray-300 font-mono text-sm leading-relaxed list-decimal list-inside">
        <li>
          <span class="text-white font-bold">Decide whether you need a number or a position.</span>
          A number you can chart, cite or license points at an index provider. A position you can
          hold points at a builder or your own execution. Most disappointed buyers picked the wrong
          side of that line.
        </li>
        <li>
          <span class="text-white font-bold">Check the country before the price.</span>
          Polyvaults blocks the US, UK, Germany, France, Italy, the Netherlands, Belgium and
          Australia outright, and is close-only in Poland, Singapore, South Korea, Thailand and
          Taiwan. Adjacent's free tier is open, but its paid plans forbid redistribution and use in a
          financial product, which rules out white-labelling on a $250 plan.
        </li>
        <li>
          <span class="text-white font-bold">Ask what the universe is.</span>
          Kalshi and Polymarket price the same question differently, and an index that quietly uses
          one venue is not the same instrument as one that blends both. Adjacent's methodology
          document names the venues and the eligibility rule per index; a builder's AI curation does
          not publish an equivalent rule.
        </li>
        <li>
          <span class="text-white font-bold">Then convert every fee to an annual cost at your size.</span>
          Polyvaults takes 5% of profit; Adjacent's paid data plans are $50 and $250 a month. They
          buy different things, so price both against the position you actually intend to run rather
          than comparing a percentage to a subscription.
        </li>
        <li>
          <span class="text-white font-bold">Only then count the engineering.</span>
          Building it yourself is free at the API and expensive in maintenance: venue migrations,
          resolved legs, stale quotes and a methodology you have to defend. Budget for that, not for
          the API call.
        </li>
      </ol>
    </div>
  </section>

  <!-- Accuracy and coverage -->
  <section class="mb-12" aria-labelledby="accuracy">
    <h2 id="accuracy" class="text-2xl font-black text-white uppercase tracking-tight mb-3 flex items-center">
      <span class="text-neon-green mr-2">◷</span> Best prediction market index provider for accuracy and coverage
    </h2>
    <div class="border border-terminal-slate bg-terminal-dark p-6 font-mono text-sm text-gray-300 leading-relaxed space-y-4">
      <p>
        "Which provider is most accurate" has no clean answer, because an index is not a forecast.
        It reports what the market implies. Four things decide whether it is a good reading:
        constituent selection, which price is used (mid, last trade, or a depth-weighted mid), how
        stale or thin quotes are filtered, and how a resolved or voided leg is handled.
      </p>
      <p>
        <span class="text-white">Adjacent</span> is the only one of the four that documents all four
        per index, with a version number and an effective date, and publishes official daily values
        alongside the intraday level. That is an audit trail, not an accuracy score — and for an
        index, the trail is the thing you can check.
      </p>
      <p>
        <span class="text-white">EDJE</span> publishes six composites at a 60-second cadence and sells
        model retrain diagnostics — Brier deltas per module — on its Desk and Institutional tiers. That
        measures the accuracy of its own probability model, which feeds the indices; it is not a
        published accuracy record for the composite levels themselves.
      </p>
      <p>
        <span class="text-white">Polyvaults</span> describes weights and per-leg rationale but no
        public backtest, so read its levels as the sum of the Polymarket legs it actually bought, at
        the spread it paid, minus a 5% cut of profit. Its own risk pages are explicit that AI
        curation and settlement/liquidity are separate risks.
      </p>
      <p>
        <span class="text-white">Coverage</span> is the easier comparison: Adjacent names Kalshi and
        Polymarket; Polyvaults is Polymarket-only on Polygon in USDC; EDJE spans five US-legal
        exchanges; a self-built index covers exactly what you connect.
      </p>
    </div>
  </section>

  <!-- Before you commit -->
  <section class="mb-12" aria-labelledby="checks">
    <h2 id="checks" class="text-2xl font-black text-white uppercase tracking-tight mb-3 flex items-center">
      <span class="text-neon-green mr-2">!</span> Five checks before you commit
    </h2>
    <ul class="space-y-3 font-mono text-sm text-gray-300 leading-relaxed">
      <li class="border-l-2 border-terminal-slate pl-4">
        <span class="text-white">Ask for the methodology document, not the marketing page.</span>
        If there is no version number and effective date, there is no index — only a chart.
      </li>
      <li class="border-l-2 border-terminal-slate pl-4">
        <span class="text-white">Ask which price feeds the level.</span>
        A mid on a thin book and a last trade ten minutes old produce different numbers on the same
        market.
      </li>
      <li class="border-l-2 border-terminal-slate pl-4">
        <span class="text-white">Ask what happens when a leg resolves mid-month.</span>
        Cash, roll, or drop: each gives a different series, and only one of them is documented.
      </li>
      <li class="border-l-2 border-terminal-slate pl-4">
        <span class="text-white">Ask whether you may redistribute the level.</span>
        Adjacent's self-serve plans say no; that single sentence decides most commercial use cases.
      </li>
      <li class="border-l-2 border-terminal-slate pl-4">
        <span class="text-white">Ask who holds the legs.</span>
        A published index and a vault-backed basket are different risks, different fees and
        different exit paths.
      </li>
    </ul>
  </section>

  <!-- Cadence -->
  <section class="mb-12" aria-labelledby="cadence">
    <h2 id="cadence" class="text-2xl font-black text-white uppercase tracking-tight mb-3 flex items-center">
      <span class="text-neon-green mr-2">↻</span> How this page is kept current
    </h2>
    <div class="border border-terminal-slate bg-terminal-dark p-6 font-mono text-sm text-gray-300 leading-relaxed space-y-3">
      <p>
        This is a dated edition; the next review is <span class="text-white">{NEXT_REVIEW}</span>.
        Each review re-reads every pricing page, the methodology and geographic-restriction pages,
        and the venue API docs above. Anything that moved is edited in place and the date is bumped.
      </p>
      <p class="text-gray-400">
        Know a provider that sells custom indices and is not here?
        <a href="/submit" class="text-neon-green underline decoration-dotted underline-offset-2">Tell us</a>
        and it goes into the next edition.
      </p>
    </div>
  </section>

  <!-- Sources -->
  <section class="mb-10" aria-labelledby="sources">
    <h2 id="sources" class="text-xl font-black text-white uppercase tracking-tight mb-2 flex items-center">
      <span class="text-neon-green mr-2">↗</span> Sources
    </h2>
    <p class="text-gray-500 font-mono text-xs mb-4">
      Every figure above traces to one of these. The date is when we read it. Pricing is read from
      the vendor's own page, never from a summary.
    </p>
    <ol class="space-y-3 font-mono text-xs">
      {#each sources as source, i}
        <li class="flex gap-3 border-b border-terminal-slate/40 pb-3">
          <span class="text-dim-gray shrink-0 w-6">{i + 1}.</span>
          <div class="min-w-0">
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              class="text-neon-blue hover:text-white underline decoration-dotted underline-offset-2 break-words"
              >{source.label}</a
            >
            <span class="text-gray-500 ml-2 whitespace-nowrap">checked {source.date}</span>
            {#if source.note}
              <p class="text-gray-500 mt-1 leading-relaxed">{source.note}</p>
            {/if}
          </div>
        </li>
      {/each}
    </ol>
  </section>

  <!-- Bottom note -->
  <div class="text-center py-6 border-t border-terminal-slate">
    <p class="text-gray-500 font-mono text-xs leading-relaxed max-w-2xl mx-auto">
      Nothing on this page is financial advice, and no provider pays for placement. Fees, coverage and
      access rules change without notice — check them in the product before you commit capital,
      including the ones on this page.
    </p>
  </div>
</div>
