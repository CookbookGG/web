<script lang="ts">
	import Highlighted from '../Highlighted.svelte';
	import type { SwitcherData, SwitcherItem } from '../types';

	const CHILD_LIMIT = 8;

	const { item, data }: { item: SwitcherItem; data: SwitcherData } = $props();

	const children = $derived(
		data.items.filter(
			(entry) =>
				entry.href.startsWith(`${item.href}/`) && entry.trail.length === item.trail.length + 1
		)
	);
	const description = $derived(data.shard?.folders[item.href]?.description);
</script>

<div class="flex flex-col gap-3">
	<div>
		<p class="font-medium text-fg"><Highlighted text={item.title} query={data.query} /></p>
		<p class="truncate text-xs text-fg-muted">
			<Highlighted text={item.trail.join(' / ')} query={data.query} />
		</p>
	</div>
	{#if description}
		<p class="text-sm text-fg-muted"><Highlighted text={description} query={data.query} /></p>
	{/if}
	<ul class="flex flex-col gap-1 text-sm text-fg-muted">
		{#each children.slice(0, CHILD_LIMIT) as child (child.key)}
			<li class="truncate"><Highlighted text={child.title} query={data.query} /></li>
		{/each}
		{#if children.length > CHILD_LIMIT}
			<li>+{children.length - CHILD_LIMIT} more</li>
		{/if}
	</ul>
</div>
