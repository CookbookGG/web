<script lang="ts">
	import ClipHighlights from '$lib/components/home/ClipHighlights.svelte';
	import ContributePanel from '$lib/components/home/ContributePanel.svelte';
	import CookbookGrid from '$lib/components/home/CookbookGrid.svelte';
	import FeaturedGrid from '$lib/components/home/FeaturedGrid.svelte';
	import HomeFooter from '$lib/components/home/HomeFooter.svelte';
	import HomeHeader from '$lib/components/home/HomeHeader.svelte';
	import HomeHero from '$lib/components/home/HomeHero.svelte';
	import SwitcherHost from '$lib/components/switcher/SwitcherHost.svelte';

	const { data } = $props();
</script>

<svelte:head>
	{@html data.head}
</svelte:head>

<HomeHeader />
<main>
	<HomeHero stats={data.stats} banner={data.banner} />
	<CookbookGrid cookbooks={data.cookbooks} />
	<FeaturedGrid cards={data.featured} />
	<ClipHighlights clips={data.clips} clipsHref={data.clipsHref} />
	<ContributePanel />
</main>
<HomeFooter />
<SwitcherHost />
