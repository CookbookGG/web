<script lang="ts">
	import { Shell } from '$lib/ui';
	import Sidebar from '$lib/components/layout/Sidebar.svelte';

	const { children, data } = $props();
</script>

<svelte:head>
	{#if data.nav.hidden}
		<meta name="robots" content="noindex" />
	{/if}
</svelte:head>

<Shell navLabel="Navigation">
	{#snippet nav()}
		<Sidebar nav={data.nav} cookbooks={data.cookbooks} />
	{/snippet}
	{@render children()}
</Shell>
