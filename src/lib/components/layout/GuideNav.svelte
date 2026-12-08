<script lang="ts">
	import { page } from '$app/state';
	import { Icon, Link } from '$lib/ui';
	import type { NavCookbook } from '$lib/types/content';
	import SidebarNode from './SidebarNode.svelte';
	import { isClipsCurrent } from './utils/nav/isClipsCurrent';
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
	{#if nav.postCount > 0}
		<div data-sveltekit-preload-code="hover" class="mb-1 border-b border-border pb-2">
			<Link
				href={nav.href}
				current={isClipsCurrent(page.url.pathname, nav.href)}
				class="flex items-center gap-1.5 px-2 py-1.5 text-sm"
			>
				<Icon name="clips" class="size-3.5" />
				<span class="truncate">Clips</span>
			</Link>
		</div>
	{/if}
	{#each nav.items as node (node.href)}
		<SidebarNode {node} defaultOpen={node.href === openByDefault} />
	{/each}
</nav>
