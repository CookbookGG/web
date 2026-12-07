<script lang="ts">
	import { pageTitle } from '$lib/utils/strings/pageTitle';
	import NodeOutline from '$lib/components/content/NodeOutline.svelte';

	const { data } = $props();
	const { nav } = $derived(data);
</script>

<svelte:head>
	<title>{pageTitle(nav.title)}</title>
</svelte:head>

<main class="flex max-w-measure flex-col gap-4">
	<h1 class="text-3xl font-bold">{nav.title}</h1>
	{#if nav.description}
		<p class="text-fg-muted">{nav.description}</p>
	{/if}
	<NodeOutline nodes={nav.items} />
</main>
