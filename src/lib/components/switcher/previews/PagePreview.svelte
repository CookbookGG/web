<script lang="ts">
	import Highlighted from '../Highlighted.svelte';
	import type { SwitcherData, SwitcherItem } from '../types';
	import PreviewSkeleton from './PreviewSkeleton.svelte';

	const { item, data }: { item: SwitcherItem; data: SwitcherData } = $props();

	const preview = $derived(data.shard?.pages[item.href]);
</script>

<div class="flex flex-col gap-3">
	<div>
		<p class="font-medium text-fg"><Highlighted text={item.title} query={data.query} /></p>
		<p class="truncate text-xs text-fg-muted">
			<Highlighted text={item.trail.join(' / ')} query={data.query} />
		</p>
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
			<p class="text-sm text-fg-muted">
				<Highlighted text={preview.excerpt} query={data.query} />
			</p>
		{/if}
	{/if}
</div>
