<script lang="ts">
	import { page } from '$app/state';
	import { Button, Popover } from '$lib/ui';
	import type { CookbookSummary, NavCookbook } from '$lib/types/content';
	import CookbookSwitcher from './CookbookSwitcher.svelte';
	import SidebarGuide from './SidebarGuide.svelte';

	const { nav, cookbooks }: { nav: NavCookbook; cookbooks: CookbookSummary[] } = $props();
</script>

<div class="p-4 md:hidden">
	<Button popovertarget="sidebar" label="Open navigation">Menu</Button>
</div>

<Popover
	id="sidebar"
	label="Navigation"
	closeKey={page.url.pathname}
	class="w-72 border-r border-border md:fixed md:inset-y-0 md:left-0 md:block! md:w-(--sidebar-width)"
>
	<nav class="flex flex-col gap-2 p-4">
		{#if nav.banner}
			<img
				src={nav.banner}
				alt=""
				width="640"
				height="360"
				class="aspect-video w-full rounded-md object-cover"
			/>
		{/if}
		<CookbookSwitcher current={nav} {cookbooks} />
		{#each nav.guides as guide (guide.slug)}
			<SidebarGuide {guide} />
		{/each}
	</nav>
</Popover>
