<script lang="ts">
	import { Shell } from '$lib/ui';
	import Sidebar from '$lib/components/layout/Sidebar.svelte';
	import SwitcherButton from '$lib/components/switcher/SwitcherButton.svelte';
	import SwitcherHost from '$lib/components/switcher/SwitcherHost.svelte';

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
	{#snippet toolbar()}
		<SwitcherButton />
	{/snippet}
	{#snippet overlay()}
		<SwitcherHost cookbook={data.nav.slug} />
	{/snippet}
	{@render children()}
</Shell>
