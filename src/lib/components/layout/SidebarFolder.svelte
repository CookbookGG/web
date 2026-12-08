<script lang="ts">
	import { untrack } from 'svelte';
	import { page } from '$app/state';
	import { Disclosure, Icon } from '$lib/ui';
	import type { NavFolder } from '$lib/types/content';
	import SidebarNode from './SidebarNode.svelte';
	import { isWithinGuide } from './utils/nav/isWithinGuide';

	const { folder, defaultOpen = false }: { folder: NavFolder; defaultOpen?: boolean } = $props();
	const within = $derived(isWithinGuide(page.url.pathname, folder.href));
	let open = $state(untrack(() => defaultOpen || within));

	$effect(() => {
		if (within) open = true;
	});
</script>

<Disclosure bind:open>
	{#snippet summary()}
		<Icon name="folder" class="group-open:hidden" />
		<Icon name="folder-open" class="hidden group-open:block" />
		<span class="truncate">{folder.title}</span>
	{/snippet}
	<div class="my-1 ml-3 flex flex-col gap-0.5 border-l border-border pl-1.5">
		{#each folder.children as child (child.href)}
			<SidebarNode node={child} />
		{/each}
	</div>
</Disclosure>
