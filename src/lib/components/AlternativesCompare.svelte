<script lang="ts">
	import { toolBySlug, type AlternativesPage } from '$lib/data/alternatives';
	import { categoryToSlug, type Tool } from '$lib/data/schema';

	export let page: AlternativesPage;

	const SITE = 'https://predictiontools.directory';

	$: subject = toolBySlug(page.subjectSlug) as Tool;
	$: columns = page.alternatives.map((entry) => ({
		entry,
		tool: toolBySlug(entry.slug) as Tool
	}));

	const join = (values: string[] | undefined): string =>
		values && values.length > 0 ? values.join(', ') : '—';

	const dataAccess = (tool: Tool): string => {
		if (tool.apiAccess) return tool.apiAccess;
		return tool.platform?.includes('API') ? 'API' : '—';
	};

	type Cell = { text: string; sub?: string };
	type Row = { label: string; cells: Cell[] };

	// Every cell is a field of a directory record. The subject's record is the same shape as
	// the alternatives', so nothing on the page is scored or reworded from site copy.
	$: rows = (
		[
			{
				label: 'What it does',
				cells: [subject, ...columns.map((c) => c.tool)].map((tool) => ({
					text: tool.shortDescription
				}))
			},
			{
				label: 'Pricing',
				cells: [subject, ...columns.map((c) => c.tool)].map((tool) => ({
					text: tool.pricing ?? 'No pricing tier recorded',
					sub: tool.pricingDetails
				}))
			},
			{
				label: 'Access',
				cells: [subject, ...columns.map((c) => c.tool)].map((tool) => ({
					text: tool.access ?? '—'
				}))
			},
			{
				label: 'Venues covered',
				cells: [subject, ...columns.map((c) => c.tool)].map((tool) => ({
					text: join(tool.supportedMarkets)
				}))
			},
			{
				label: 'Platforms',
				cells: [subject, ...columns.map((c) => c.tool)].map((tool) => ({
					text: join(tool.platform)
				}))
			},
			{
				label: 'Data and API',
				cells: [subject, ...columns.map((c) => c.tool)].map((tool) => ({
					text: dataAccess(tool)
				}))
			},
			{
				label: 'Record checked',
				cells: [subject, ...columns.map((c) => c.tool)].map((tool) => ({
					text: tool.lastVerified ?? 'unknown'
				}))
			}
		] as Row[]
	).filter((row) => row.cells.some((cell) => cell.text !== '—'));

	$: tools = [subject, ...columns.map((c) => c.tool)];
</script>

<svelte:head>
	<title>{page.title} | Prediction Tools</title>
	<meta name="description" content={page.description} />
	<link rel="canonical" href="{SITE}/compare/{page.slug}" />

	<!-- Open Graph -->
	<meta property="og:type" content="article" />
	<meta property="og:title" content="{page.title} | Prediction Tools" />
	<meta property="og:description" content={page.description} />
	<meta property="og:url" content="{SITE}/compare/{page.slug}" />
	<meta property="og:image" content="{SITE}/og-image.png" />
	<meta property="og:site_name" content="predictiontools.directory" />

	<!-- Twitter Card -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content="@predictiontools" />
	<meta name="twitter:title" content={page.title} />
	<meta name="twitter:description" content={page.description} />
	<meta name="twitter:image" content="{SITE}/og-image.png" />

	<!-- JSON-LD -->
	{@html `<script type="application/ld+json">${JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'Article',
		headline: page.title,
		url: `${SITE}/compare/${page.slug}`,
		description: page.description,
		dateModified: page.checked,
		author: {
			'@type': 'Organization',
			name: 'predictiontools.directory',
			url: SITE
		},
		about: tools.map((tool) => ({
			'@type': 'SoftwareApplication',
			name: tool.name,
			applicationCategory: 'Prediction Market',
			url: tool.url
		}))
	})}</script>`}
</svelte:head>

<div class="max-w-5xl mx-auto">
	<!-- Breadcrumb -->
	<nav class="flex mb-8 font-mono text-xs sm:text-sm tracking-tight" aria-label="Breadcrumb">
		<ol class="flex items-center space-x-2 text-dim-gray">
			<li>
				<a href="/" class="hover:text-white transition-colors uppercase">HOME</a>
			</li>
			<li class="flex items-center space-x-2">
				<span>/</span>
				<a href="/category/{categoryToSlug(subject.category)}" class="hover:text-white uppercase"
					>COMPARE</a
				>
			</li>
			<li class="flex items-center space-x-2">
				<span>/</span>
				<span class="text-white uppercase">{subject.name} ALTERNATIVES</span>
			</li>
		</ol>
	</nav>

	<!-- Hero -->
	<header class="space-y-5 py-6 mb-8 border-b border-terminal-slate pb-8">
		<h1
			class="text-3xl sm:text-5xl font-black font-sans tracking-tighter text-white uppercase leading-tight"
		>
			<span class="text-neon-green">{subject.name}</span>
			<span class="text-gray-600 mx-3 text-4xl">/</span>
			<span class="text-neon-blue">{page.headingTail}</span>
		</h1>

		<!-- Quick answer: the verdict, before the detail -->
		<div class="border border-neon-green bg-terminal-black p-5 sm:p-6">
			<h2 class="text-xs font-mono uppercase tracking-widest text-neon-green mb-3">Quick answer</h2>
			<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-sm text-gray-200 leading-relaxed">
				{#each page.quick as item}
					<p>
						<span class="text-neon-green font-bold uppercase block mb-1 text-xs tracking-wider"
							>{item.label}</span
						>{item.body}
					</p>
				{/each}
			</div>
			<p class="font-mono text-xs text-gray-500 mt-4 pt-3 border-t border-terminal-slate">
				Every cell below is a directory record or a page listed in the sources —
				checked {page.checked}. The table covers {page.alternatives.length} alternatives, not every
				tool in the category.
			</p>
		</div>

		<p class="text-lg text-gray-300 max-w-3xl font-mono leading-relaxed">{page.intro}</p>
		<div class="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-gray-500">
			<span class="text-neon-green uppercase tracking-wider">Last updated {page.checked}</span>
			<span class="text-terminal-slate">|</span>
			<a
				href="/tool/{subject.slug}"
				class="text-neon-green hover:text-white underline decoration-dotted underline-offset-2"
				>{subject.name} profile</a
			>
			<span class="text-terminal-slate">|</span>
			<span>{page.sources.length} sources, listed at the bottom</span>
		</div>
	</header>

	<!-- The comparison table -->
	<section class="mb-12" aria-labelledby="table">
		<h2
			id="table"
			class="text-xl font-black font-sans tracking-tighter text-white uppercase mb-4 flex items-center"
		>
			<span class="text-neon-green mr-3">▸</span>
			{subject.name} against {page.alternatives.length} alternatives
		</h2>
		<div class="border border-terminal-slate bg-terminal-dark overflow-x-auto">
			<table class="w-full text-sm font-mono min-w-[900px]">
				<thead>
					<tr class="border-b border-terminal-slate">
						<th
							scope="col"
							class="text-left px-4 py-3 text-gray-500 uppercase tracking-wider text-xs w-36"
						>
							Field
						</th>
						{#each tools as tool, i}
							<th
								scope="col"
								class="text-left px-4 py-3 text-xs uppercase tracking-wider align-bottom"
							>
								<a
									href="/tool/{tool.slug}"
									class={i === 0
										? 'text-neon-green hover:text-white'
										: 'text-neon-blue hover:text-white'}>{tool.name}</a
								>
								{#if i === 0}
									<span class="block text-[10px] text-gray-500 normal-case tracking-normal mt-1"
										>this page’s subject</span
									>
								{/if}
							</th>
						{/each}
					</tr>
				</thead>
				<tbody>
					{#each rows as row}
						<tr class="border-b border-terminal-slate/50 align-top">
							<th
								scope="row"
								class="px-4 py-4 text-gray-500 text-xs uppercase tracking-wider text-left font-normal"
							>
								{row.label}
							</th>
							{#each row.cells as cell}
								<td class="px-4 py-4 text-gray-300 text-xs leading-relaxed">
									{cell.text}
									{#if cell.sub}
										<span class="block text-gray-500 mt-1 leading-relaxed">{cell.sub}</span>
									{/if}
								</td>
							{/each}
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<p class="text-gray-400 font-mono text-xs leading-relaxed mt-4">
			A dash means this directory holds no entry for that field — not that the tool has no such
			offering. Pricing notes are the record’s own wording, and each record names the date it was
			last verified.
		</p>
	</section>

	<!-- Why each alternative -->
	<section class="mb-12" aria-labelledby="why">
		<h2
			id="why"
			class="text-xl font-black font-sans tracking-tighter text-white uppercase mb-4 flex items-center"
		>
			<span class="text-neon-green mr-3">▸</span>
			Why you would pick each one — and when not to
		</h2>
		<div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
			{#each columns as column}
				<div class="border border-terminal-slate bg-terminal-dark p-5">
					<h3 class="text-base font-black font-sans tracking-tight text-white uppercase mb-1">
						<a href="/tool/{column.tool.slug}" class="hover:text-neon-green transition-colors"
							>{column.tool.name}</a
						>
					</h3>
					<p class="text-gray-400 font-mono text-xs leading-relaxed mb-4">{column.entry.why}</p>

					<div class="border-l-2 border-neon-green pl-3 mb-3">
						<span class="text-neon-green font-bold uppercase block mb-2 text-[11px] tracking-wider font-mono">
							Pick it if
						</span>
						<ul class="space-y-2">
							{#each column.entry.pickIf as item}
								<li class="flex items-start gap-2 text-gray-300 font-mono text-xs leading-relaxed">
									<span class="text-neon-green mt-0.5 shrink-0">›</span>
									<span>{item}</span>
								</li>
							{/each}
						</ul>
					</div>

					<div class="border-l-2 border-terminal-slate pl-3">
						<span class="text-gray-500 font-bold uppercase block mb-2 text-[11px] tracking-wider font-mono">
							Skip it if
						</span>
						<ul class="space-y-2">
							{#each column.entry.skipIf as item}
								<li class="flex items-start gap-2 text-gray-400 font-mono text-xs leading-relaxed">
									<span class="text-gray-600 mt-0.5 shrink-0">–</span>
									<span>{item}</span>
								</li>
							{/each}
						</ul>
					</div>
				</div>
			{/each}
		</div>
	</section>

	<!-- Verdict -->
	<section class="mb-12" aria-labelledby="verdict">
		<h2
			id="verdict"
			class="text-2xl font-black text-white uppercase tracking-tight mb-3 flex items-center"
		>
			<span class="text-neon-green mr-2">→</span> The decision, in three paragraphs
		</h2>
		<div class="border-l-2 border-neon-green pl-5 space-y-4 font-mono text-sm text-gray-300 leading-relaxed">
			{#each page.verdict as paragraph}
				<p>
					<span class="text-white font-bold">{paragraph.lead}</span>
					{paragraph.body}
				</p>
			{/each}
		</div>
	</section>

	<!-- The subject record -->
	<section class="mb-12" aria-labelledby="subject">
		<h2
			id="subject"
			class="text-xl font-black font-sans tracking-tighter text-white uppercase mb-4 flex items-center"
		>
			<span class="text-neon-green mr-3">▸</span>
			The record this page compares against
		</h2>
		<div class="border border-terminal-slate bg-terminal-dark p-6">
			<h3 class="text-lg font-black font-sans tracking-tight text-white uppercase mb-1">
				{subject.name}
			</h3>
			<p class="text-gray-500 font-mono text-xs mb-4">{subject.shortDescription}</p>
			<p class="text-gray-300 font-mono text-sm leading-relaxed mb-4">{subject.description}</p>
			<div class="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs border-t border-terminal-slate pt-4">
				<a
					href="/tool/{subject.slug}"
					class="text-neon-green hover:text-white underline decoration-dotted underline-offset-2"
					>Full profile</a
				>
				<a
					href={subject.url}
					target="_blank"
					rel="noopener noreferrer"
					class="text-gray-400 hover:text-white underline decoration-dotted underline-offset-2"
					>Official site</a
				>
				<a
					href="/category/{categoryToSlug(subject.category)}"
					class="text-gray-400 hover:text-white underline decoration-dotted underline-offset-2"
					>{subject.category} category</a
				>
			</div>
		</div>
	</section>

	<!-- Sources -->
	<section class="mb-10" aria-labelledby="sources">
		<h2
			id="sources"
			class="text-xl font-black text-white uppercase tracking-tight mb-2 flex items-center"
		>
			<span class="text-neon-green mr-2">↗</span> Sources
		</h2>
		<p class="text-gray-500 font-mono text-xs mb-4">
			Every figure above traces to one of these. The date is when we read it, and where the source
			publishes its own effective date we list that too. Fee and plan figures are read from the
			vendor itself, never from a summary.
		</p>
		<ol class="space-y-3 font-mono text-xs">
			{#each page.sources as source, i}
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

	<!-- Bottom CTA -->
	<div class="text-center py-6 border-t border-terminal-slate">
		<p class="text-gray-500 font-mono text-xs mb-3">
			Spotted a fee change we missed, or a tool that belongs on this page?
		</p>
		<a
			href="/submit"
			class="inline-flex items-center justify-center px-5 py-2.5 border border-neon-green text-neon-green hover:bg-neon-green hover:text-terminal-black transition-colors font-mono text-xs uppercase"
		>
			TELL US
		</a>
	</div>
</div>
