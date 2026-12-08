<script lang="ts">
	import { Shell } from '$lib/ui';
	import Sidebar from '$lib/components/layout/Sidebar.svelte';
	import SwitcherButton from '$lib/components/switcher/SwitcherButton.svelte';
	import CookbookSwitcherHost from '$lib/components/switcher/CookbookSwitcherHost.svelte';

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
		<CookbookSwitcherHost cookbook={data.nav.slug} />
	{/snippet}
	{@render children()}
</Shell>
