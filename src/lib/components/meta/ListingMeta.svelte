<script lang="ts">
	import { siteOrigin } from '$lib/config/site';

	type Props = {
		href: string;
		description: string;
		prev?: string;
		next?: string;
		noindex?: boolean;
	};

	const { href, description, prev, next, noindex = false }: Props = $props();
</script>

<svelte:head>
	<link rel="canonical" href={siteOrigin + href} />
	{#if prev}
		<link rel="prev" href={prev} />
	{/if}
	{#if next}
		<link rel="next" href={next} />
	{/if}
	<meta name="description" content={description} />
	{#if noindex}
		<meta name="robots" content="noindex, follow" />
	{/if}
</svelte:head>
