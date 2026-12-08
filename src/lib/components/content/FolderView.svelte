<script lang="ts">
	import type { Crumb, NavFolder } from '$lib/types/content';
	import { pageTitle } from '$lib/utils/strings/pageTitle';
	import PageHeader from './PageHeader.svelte';
	import NodeOutline from './NodeOutline.svelte';

	const { folder, crumbs }: { folder: NavFolder; crumbs: Crumb[] } = $props();
</script>

<svelte:head>
	<title>{pageTitle(folder.title)}</title>
	{#if folder.description}
		<meta name="description" content={folder.description} />
	{/if}
</svelte:head>

<PageHeader {crumbs} />

<main class="flex max-w-measure flex-col gap-4">
	<h1 class="text-3xl font-bold">{folder.title}</h1>
	{#if folder.description}
		<p class="text-fg-muted">{folder.description}</p>
	{/if}
	<NodeOutline nodes={folder.children} />
</main>
