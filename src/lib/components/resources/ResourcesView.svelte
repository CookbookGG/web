<script lang="ts">
	import PageHeader from '$lib/components/content/PageHeader.svelte';
	import type { Crumb } from '$lib/types/content';
	import type { Resources } from '$lib/types/resources';
	import { pageTitle } from '$lib/utils/strings/pageTitle';
	import ResourceItem from './ResourceItem.svelte';

	const { resources, crumbs, title }: { resources: Resources; crumbs: Crumb[]; title: string } =
		$props();
</script>

<svelte:head>
	<title>{pageTitle(`${title} resources`)}</title>
	<meta
		name="description"
		content="{resources.items.length} curated external links for the {title} cookbook"
	/>
</svelte:head>

<PageHeader {crumbs} />

<main class="flex max-w-measure flex-col gap-4">
	<h1 class="text-3xl font-bold">{title} resources</h1>
	<ul class="flex flex-col gap-3">
		{#each resources.items as resource (resource.url)}
			<ResourceItem {resource} cookbook={resources.cookbook} />
		{/each}
	</ul>
</main>
