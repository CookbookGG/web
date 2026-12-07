<script lang="ts">
	import Sidebar from '$lib/components/layout/Sidebar.svelte';

	const { children, data } = $props();
</script>

<svelte:head>
	{#if data.nav.hidden}
		<meta name="robots" content="noindex" />
	{/if}
</svelte:head>

<Sidebar nav={data.nav} cookbooks={data.cookbooks} />
<div class="min-h-screen p-4 md:ml-(--nav-width) md:pt-16 md:pr-8 md:pb-8 md:pl-14">
	{@render children()}
</div>
