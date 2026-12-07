<script lang="ts">
	import NodeOutline from '$lib/components/content/NodeOutline.svelte';

	const { data } = $props();
	const { nav } = $derived(data);
</script>

<svelte:head>
	<title>{nav.title}</title>
</svelte:head>

<main class="flex max-w-measure flex-col gap-4">
	<h1 class="text-3xl font-bold md:-ml-10">{nav.title}</h1>
	{#if nav.description}
		<p class="text-fg-muted md:-ml-10">{nav.description}</p>
	{/if}
	<NodeOutline nodes={nav.items} />
</main>
