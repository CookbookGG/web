<script lang="ts">
	import { tocSpy } from '$lib/actions/tocSpy';
	import Breadcrumbs from '$lib/components/content/Breadcrumbs.svelte';
	import Prose from '$lib/components/content/Prose.svelte';
	import SectionPager from '$lib/components/content/SectionPager.svelte';
	import Toc from '$lib/components/content/Toc.svelte';
	import type { Crumb, Section, SectionSummary } from '$lib/types/content';

	const {
		section,
		crumbs,
		neighbours
	}: {
		section: Section;
		crumbs: Crumb[];
		neighbours: { prev?: SectionSummary; next?: SectionSummary };
	} = $props();
	const showToc = $derived(section.headings.length >= 2);
</script>

<svelte:head>
	<title>{section.title}</title>
	{#if section.description}
		<meta name="description" content={section.description} />
	{/if}
</svelte:head>

<main
	class={[
		'flex flex-col gap-6',
		showToc &&
			'min-[1600px]:grid min-[1600px]:grid-cols-[minmax(0,var(--measure))_minmax(0,1fr)] min-[1600px]:gap-x-8'
	]}
	{@attach tocSpy(section.headings.map(({ id }) => id))}
>
	<header class="flex max-w-measure flex-col gap-1 min-[1600px]:col-start-1">
		<Breadcrumbs {crumbs} />
		<h1 class="text-3xl font-bold">{section.title}</h1>
		{#if section.authors.length > 0}
			<p class="text-sm text-fg-muted">By {section.authors.join(', ')}</p>
		{/if}
		{#if section.updated}
			<p class="text-sm text-fg-muted">Updated {section.updated}</p>
		{/if}
	</header>
	{#if showToc}
		<Toc
			headings={section.headings}
			class="max-w-measure min-[1600px]:sticky min-[1600px]:w-56 min-[1600px]:justify-self-end min-[1600px]:top-8 min-[1600px]:col-start-2 min-[1600px]:row-span-3 min-[1600px]:row-start-1 min-[1600px]:self-start"
		/>
	{/if}
	<div class="min-w-0 min-[1600px]:col-start-1">
		<Prose html={section.html} />
	</div>
	<div class="min-[1600px]:col-start-1">
		<SectionPager prev={neighbours.prev} next={neighbours.next} />
	</div>
</main>
