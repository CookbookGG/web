<script lang="ts">
	import type { CookbookSummary, NavCookbook } from '$lib/types/content';
	import CookbookRail from './CookbookRail.svelte';
	import GuideNav from './GuideNav.svelte';

	const { nav, cookbooks }: { nav: NavCookbook; cookbooks: CookbookSummary[] } = $props();
</script>

<div class="flex h-full w-full">
	<CookbookRail {cookbooks} />
	<GuideNav {nav} />
</div>
