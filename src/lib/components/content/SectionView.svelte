<script lang="ts">
	import { AsideLayout } from '$lib/ui';
	import { tocSpy } from '$lib/actions/tocSpy';
	import { pageTitle } from '$lib/utils/strings/pageTitle';
	import PageHeader from '$lib/components/content/PageHeader.svelte';
	import Prose from '$lib/components/content/Prose.svelte';
	import Toc from '$lib/components/content/Toc.svelte';
	import type { Crumb, Section } from '$lib/types/content';

	const { section, crumbs }: { section: Section; crumbs: Crumb[] } = $props();
	const showToc = $derived(section.headings.length >= 2);
</script>

<svelte:head>
	<title>{pageTitle(section.title)}</title>
	{#if section.description}
		<meta name="description" content={section.description} />
	{/if}
</svelte:head>

{#snippet toc()}
	<Toc headings={section.headings} />
{/snippet}

<PageHeader {crumbs} />

<main {@attach tocSpy(section.headings.map(({ id }) => id))}>
	<AsideLayout aside={showToc ? toc : undefined}>
		{#snippet header()}
			<header class="flex max-w-measure flex-col gap-1">
				<h1 class="text-3xl font-bold">{section.title}</h1>
				{#if section.authors.length > 0}
					<p class="text-sm text-fg-muted">By {section.authors.join(', ')}</p>
				{/if}
				{#if section.updated}
					<p class="text-sm text-fg-muted">Updated {section.updated}</p>
				{/if}
			</header>
		{/snippet}
		<Prose html={section.html} />
	</AsideLayout>
</main>
