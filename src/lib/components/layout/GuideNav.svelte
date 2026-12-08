<script lang="ts">
	import type { NavCookbook } from '$lib/types/content';
	import CookbookLinks from './CookbookLinks.svelte';
	import SidebarNode from './SidebarNode.svelte';
	import { firstFolderHref } from './utils/nav/firstFolderHref';

	const { nav }: { nav: NavCookbook } = $props();
	const openByDefault = $derived(firstFolderHref(nav.items));
</script>

<nav
	aria-label="{nav.title} guides"
	class="scroll-thin flex h-full max-w-(--sidebar-width) min-w-0 flex-1 flex-col gap-1.5 px-1 py-2"
>
	{#if nav.banner}
		<img
			src={nav.banner}
			alt=""
			referrerpolicy="no-referrer"
			width="640"
			height="360"
			class="aspect-video w-full rounded-md object-cover"
		/>
	{/if}
	<p class="px-2 text-lg font-semibold">{nav.title}</p>
	<CookbookLinks {nav} />
	{#each nav.items as node (node.href)}
		<SidebarNode {node} defaultOpen={node.href === openByDefault} />
	{/each}
</nav>
