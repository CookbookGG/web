<script lang="ts">
	import { ShellHeader } from '$lib/ui';
	import { pageTitle } from '$lib/utils/strings/pageTitle';
	import type { NavCookbook } from '$lib/types/content';
	import NodeOutline from './NodeOutline.svelte';

	const { nav }: { nav: NavCookbook } = $props();
</script>

<svelte:head>
	<title>{pageTitle(nav.title)}</title>
</svelte:head>

<ShellHeader />

<main class="flex max-w-measure flex-col gap-4">
	<h1 class="text-3xl font-bold">{nav.title}</h1>
	{#if nav.description}
		<p class="text-fg-muted">{nav.description}</p>
	{/if}
	<NodeOutline nodes={nav.items} />
</main>
