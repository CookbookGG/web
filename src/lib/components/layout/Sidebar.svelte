<script lang="ts">
	import { page } from '$app/state';
	import { Button, Icon, Popover } from '$lib/ui';
	import type { CookbookSummary, NavCookbook } from '$lib/types/content';
	import CookbookRail from './CookbookRail.svelte';
	import GuideNav from './GuideNav.svelte';

	const { nav, cookbooks }: { nav: NavCookbook; cookbooks: CookbookSummary[] } = $props();
</script>

<div class="p-4 md:hidden">
	<Button popovertarget="sidebar" label="Open navigation">
		<Icon name="menu" />
		Menu
	</Button>
</div>

<Popover
	id="sidebar"
	label="Navigation"
	closeKey={page.url.pathname}
	class="w-(--nav-width) max-w-full border-r border-border md:fixed md:inset-y-0 md:left-0 md:block!"
>
	<div class="flex h-full">
		<CookbookRail {cookbooks} />
		<GuideNav {nav} />
	</div>
</Popover>
