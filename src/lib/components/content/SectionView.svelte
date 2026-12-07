<script lang="ts">
	import Prose from '$lib/components/content/Prose.svelte';
	import SectionPager from '$lib/components/content/SectionPager.svelte';
	import type { Section, SectionSummary } from '$lib/types/content';

	const {
		section,
		neighbours
	}: { section: Section; neighbours: { prev?: SectionSummary; next?: SectionSummary } } = $props();
</script>

<svelte:head>
	<title>{section.title}</title>
	{#if section.description}
		<meta name="description" content={section.description} />
	{/if}
</svelte:head>

<main class="flex flex-col gap-6">
	<header class="flex max-w-measure flex-col gap-1">
		<h1 class="text-3xl font-bold">{section.title}</h1>
		{#if section.authors.length > 0}
			<p class="text-sm text-fg-muted">By {section.authors.join(', ')}</p>
		{/if}
		{#if section.updated}
			<p class="text-sm text-fg-muted">Updated {section.updated}</p>
		{/if}
	</header>
	<Prose html={section.html} />
	<SectionPager prev={neighbours.prev} next={neighbours.next} />
</main>
