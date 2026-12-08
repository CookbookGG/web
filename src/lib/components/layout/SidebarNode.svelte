<script lang="ts">
	import { page } from '$app/state';
	import { Icon, Link } from '$lib/ui';
	import type { NavNode } from '$lib/types/content';
	import SidebarFolder from './SidebarFolder.svelte';
	import { isCurrentHref } from './utils/nav/isCurrentHref';

	const { node, defaultOpen = false }: { node: NavNode; defaultOpen?: boolean } = $props();
</script>

{#if node.kind === 'folder'}
	<SidebarFolder folder={node} {defaultOpen} />
{:else}
	<Link
		href={node.href}
		current={isCurrentHref(page.url.pathname, node.href)}
		class="flex items-center gap-1.5 px-2 py-1.5 text-sm"
	>
		<Icon name="file" class="size-3.5" />
		<span class="truncate">{node.title}</span>
	</Link>
{/if}
