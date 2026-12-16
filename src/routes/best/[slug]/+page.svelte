<script lang="ts">
    import type { PageData } from "./$types";
    import ToolCard from "$lib/components/ToolCard.svelte";
    import { categoryToSlug } from "$lib/data/schema";
    import { SITE } from "$lib/data/landing-pages";

    export let data: PageData;
    $: page = data.landing;

    const statusLabel = (status: string | undefined) =>
        status === "shut-down" ? "shut down" : (status ?? "not active");
</script>

<svelte:head>
    <title>{page.metaTitle} | predictiontools.directory</title>
    <meta name="description" content={page.metaDescription} />
    <link rel="canonical" href={page.url} />

    <!-- Open Graph -->
    <meta property="og:type" content="website" />
    <meta property="og:title" content="{page.metaTitle} | predictiontools.directory" />
    <meta property="og:description" content={page.metaDescription} />
    <meta property="og:url" content={page.url} />
    <meta property="og:image" content="{SITE}/og-image.png" />
    <meta property="og:site_name" content="predictiontools.directory" />

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@predictiontools" />
    <meta name="twitter:title" content="{page.metaTitle} | predictiontools.directory" />
    <meta name="twitter:description" content={page.metaDescription} />
    <meta name="twitter:image" content="{SITE}/og-image.png" />

    <!-- JSON-LD -->
    {@html `<script type="application/ld+json">${JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": page.title,
        "description": page.metaDescription,
        "url": page.url,
        "numberOfItems": page.tools.length,
        "itemListElement": page.tools.map((t, i) => ({
            "@type": "ListItem",
            "position": i + 1,
            "name": t.name,
            "url": SITE + "/tool/" + t.slug
        }))
    })}</script>`}
    {#if page.faqs.length > 0}
        {@html `<script type="application/ld+json">${JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": page.faqs.map((f) => ({
                "@type": "Question",
                "name": f.q,
                "acceptedAnswer": { "@type": "Answer", "text": f.a }
            }))
        })}</script>`}
    {/if}
</svelte:head>

<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="mb-12">
        <a
            href="/"
            class="inline-flex items-center text-dim-gray hover:text-white mb-6 transition-colors font-mono text-sm"
        >
            <svg
                class="h-4 w-4 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
            >
                <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
            </svg>
            BACK TO DIRECTORY
        </a>

        <h1
            class="text-4xl md:text-5xl font-black uppercase text-white font-sans tracking-tight mb-4"
        >
            <span class="text-neon-green">#</span>{page.title}
        </h1>
        <p class="text-xl text-gray-400 font-mono mb-4">
            {page.tools.length}
            active {page.tools.length === 1 ? "tool" : "tools"}
        </p>
        <div class="prose prose-invert max-w-3xl space-y-3">
            {#each page.intro as paragraph}
                <p class="text-gray-300 text-lg">{paragraph}</p>
            {/each}
        </div>
        <p class="text-sm font-mono text-gray-500 mt-4">
            <span class="text-neon-green mr-2">?</span>
            New to prediction markets?
            <a
                href="/learn/prediction-markets"
                class="text-neon-green underline decoration-dotted underline-offset-2 hover:text-white transition-colors"
            >
                What are prediction markets?</a
            >
            — a sourced explainer on how they work and how they are regulated.
        </p>
        {#if page.groups.length > 1}
            <nav class="flex flex-wrap gap-2 mt-6" aria-label="Categories on this page">
                {#each page.groups as group}
                    <a
                        href="#{categoryToSlug(group.category)}"
                        class="border border-terminal-slate hover:border-neon-green text-gray-400 hover:text-neon-green font-mono text-xs uppercase px-3 py-1 transition-colors"
                    >
                        {group.category} ({group.tools.length})
                    </a>
                {/each}
            </nav>
        {/if}
    </div>

    {#each page.groups as group}
        <section class="mb-12" id={categoryToSlug(group.category)} aria-labelledby="h-{categoryToSlug(group.category)}">
            <div class="flex items-center justify-between border-b border-terminal-slate pb-4 mb-6">
                <h2
                    id="h-{categoryToSlug(group.category)}"
                    class="text-2xl font-black text-white uppercase tracking-tight flex items-center"
                >
                    <span class="text-neon-green mr-2">#</span>{group.category}
                </h2>
                <a
                    href="/category/{categoryToSlug(group.category)}"
                    class="text-sm font-mono text-gray-500 hover:text-neon-green transition-colors uppercase"
                >
                    All {group.category}
                </a>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {#each group.tools as tool (tool.id)}
                    <ToolCard {tool} />
                {/each}
            </div>
        </section>
    {/each}

    {#if page.faqs.length > 0}
        <section class="mb-12" aria-labelledby="faq">
            <h2
                id="faq"
                class="text-2xl font-black text-white uppercase tracking-tight mb-5 flex items-center"
            >
                <span class="text-neon-green mr-2">?</span> FAQ
            </h2>
            <div class="space-y-4 max-w-3xl">
                {#each page.faqs as faq}
                    <div class="border border-terminal-slate bg-terminal-dark p-5">
                        <h3 class="font-mono text-sm text-white font-bold mb-2">{faq.q}</h3>
                        <p class="font-mono text-xs text-gray-300 leading-relaxed">{faq.a}</p>
                    </div>
                {/each}
            </div>
        </section>
    {/if}

    {#if page.inactive.length > 0}
        <section class="mb-12" aria-labelledby="not-active">
            <h2
                id="not-active"
                class="text-xl font-black text-gray-400 uppercase tracking-tight mb-3 flex items-center"
            >
                <span class="text-gray-500 mr-2">#</span> No longer active
            </h2>
            <p class="text-gray-500 font-mono text-sm mb-4 max-w-3xl">
                These listings also match this page but are marked inactive, shut down or acquired in the directory.
            </p>
            <ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 font-mono text-sm">
                {#each page.inactive as tool (tool.id)}
                    <li class="border border-terminal-slate/60 px-3 py-2 text-gray-500">
                        <a href="/tool/{tool.slug}" class="hover:text-white transition-colors">{tool.name}</a>
                        <span class="text-xs uppercase ml-2 text-gray-600">{statusLabel(tool.status)}</span>
                    </li>
                {/each}
            </ul>
        </section>
    {/if}

    <section class="border-t border-terminal-slate pt-8" aria-labelledby="related">
        <h2 id="related" class="text-sm font-mono text-gray-500 uppercase mb-4">Related pages</h2>
        <div class="flex flex-wrap gap-3">
            {#each page.related as link}
                <a
                    href={link.href}
                    class="inline-flex items-center border border-terminal-slate hover:border-neon-green text-gray-400 hover:text-neon-green font-mono text-xs uppercase px-4 py-2 transition-colors"
                >
                    {link.label}
                </a>
            {/each}
            <a
                href="/submit"
                class="inline-flex items-center border border-terminal-slate hover:border-neon-green text-gray-400 hover:text-neon-green font-mono text-xs uppercase px-4 py-2 transition-colors"
            >
                Suggest a tool
            </a>
        </div>
    </section>
</div>
