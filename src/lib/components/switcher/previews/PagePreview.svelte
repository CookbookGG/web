<script lang="ts">
	import type { SwitcherData, SwitcherItem } from '../types';
	import PreviewSkeleton from './PreviewSkeleton.svelte';

	const { item, data }: { item: SwitcherItem; data: SwitcherData } = $props();

	const preview = $derived(data.shard?.pages[item.href]);
</script>

<div class="flex flex-col gap-3">
	<div>
		<p class="font-medium text-fg">{item.title}</p>
		<p class="truncate text-xs text-fg-muted">{item.trail.join(' / ')}</p>
	</div>
	{#if data.shard === undefined}
		<PreviewSkeleton />
	{:else}
		{#if preview?.image}
			<img
				src={preview.image}
				alt=""
				referrerpolicy="no-referrer"
				loading="lazy"
				decoding="async"
				class="aspect-video w-full rounded-md bg-surface object-cover"
			/>
		{/if}
		{#if preview?.excerpt}
			<p class="text-sm text-fg-muted">{preview.excerpt}</p>
		{/if}
	{/if}
</div>
