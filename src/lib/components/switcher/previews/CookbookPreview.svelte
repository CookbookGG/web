<script lang="ts">
	import { Avatar } from '$lib/ui';
	import { initialsFromTitle } from '$lib/utils/strings/initialsFromTitle';
	import Highlighted from '../Highlighted.svelte';
	import type { SwitcherData, SwitcherItem } from '../types';

	const { item, data }: { item: SwitcherItem; data: SwitcherData } = $props();

	const guides = $derived(
		data.items
			.filter(
				(entry) =>
					entry.cookbook === item.cookbook && entry.kind !== 'cookbook' && entry.trail.length === 1
			)
			.slice(0, 5)
	);
</script>

<div class="flex flex-col gap-3">
	{#if item.banner}
		<img
			src={item.banner}
			alt=""
			referrerpolicy="no-referrer"
			loading="lazy"
			decoding="async"
			class="aspect-video w-full rounded-md bg-surface object-cover"
		/>
	{/if}
	<div class="flex items-center gap-2">
		<Avatar variant="icon" src={item.avatar} fallback={initialsFromTitle(item.title)} />
		<p class="min-w-0 truncate font-medium text-fg">
			<Highlighted text={item.title} query={data.query} />
		</p>
	</div>
	{#if item.description}
		<p class="text-sm text-fg-muted"><Highlighted text={item.description} query={data.query} /></p>
	{/if}
	{#if guides.length > 0}
		<ul class="flex flex-col gap-1 text-sm text-fg-muted">
			{#each guides as guide (guide.key)}
				<li class="truncate"><Highlighted text={guide.title} query={data.query} /></li>
			{/each}
		</ul>
	{/if}
</div>
