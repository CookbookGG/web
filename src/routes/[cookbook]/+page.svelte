<script lang="ts">
	import { Link } from '$lib/ui';

	const { data } = $props();
	const { nav } = $derived(data);
</script>

<svelte:head>
	<title>{nav.title}</title>
</svelte:head>

<main class="flex max-w-measure flex-col gap-4">
	<h1 class="text-3xl font-bold">{nav.title}</h1>
	{#if nav.description}
		<p class="text-fg-muted">{nav.description}</p>
	{/if}
	{#each nav.guides as guide (guide.slug)}
		<section class="flex flex-col gap-1">
			<h2 class="text-xl font-semibold">{guide.title}</h2>
			{#each guide.sections as section (section.slug)}
				<Link href={section.href}>{section.title}</Link>
			{/each}
		</section>
	{/each}
</main>
