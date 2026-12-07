<script lang="ts">
	import type { NavFolder } from '$lib/types/content';
	import NodeOutline from './NodeOutline.svelte';

	const { folder }: { folder: NavFolder } = $props();
</script>

<svelte:head>
	<title>{folder.title}</title>
	{#if folder.description}
		<meta name="description" content={folder.description} />
	{/if}
</svelte:head>

<main class="flex max-w-measure flex-col gap-4">
	<h1 class="text-3xl font-bold">{folder.title}</h1>
	{#if folder.description}
		<p class="text-fg-muted">{folder.description}</p>
	{/if}
	<NodeOutline nodes={folder.children} />
</main>
