<script lang="ts">
	import type { NavCookbook } from '$lib/types/content';
	import SidebarGuide from './SidebarGuide.svelte';

	const { nav }: { nav: NavCookbook } = $props();
</script>

<nav
	aria-label="{nav.title} guides"
	class="scroll-thin flex h-full w-(--sidebar-width) flex-col gap-2 p-4"
>
	{#if nav.banner}
		<img
			src={nav.banner}
			alt=""
			width="640"
			height="360"
			class="aspect-video w-full rounded-md object-cover"
		/>
	{/if}
	<p class="px-3 text-lg font-semibold">{nav.title}</p>
	{#each nav.guides as guide, index (guide.href)}
		<SidebarGuide {guide} first={index === 0} />
	{/each}
</nav>
