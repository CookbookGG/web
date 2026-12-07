<script lang="ts">
	import type { Crumb, NavFolder } from '$lib/types/content';
	import Breadcrumbs from './Breadcrumbs.svelte';
	import NodeOutline from './NodeOutline.svelte';

	const { folder, crumbs }: { folder: NavFolder; crumbs: Crumb[] } = $props();
</script>

<svelte:head>
	<title>{folder.title}</title>
	{#if folder.description}
		<meta name="description" content={folder.description} />
	{/if}
</svelte:head>

<main class="flex max-w-measure flex-col gap-4">
	<Breadcrumbs {crumbs} />
	<h1 class="text-3xl font-bold">{folder.title}</h1>
	{#if folder.description}
		<p class="text-fg-muted">{folder.description}</p>
	{/if}
	<NodeOutline nodes={folder.children} />
</main>
