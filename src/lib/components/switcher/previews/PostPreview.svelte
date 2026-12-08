<script lang="ts">
	import { formatPostDate } from '$lib/utils/dates/formatPostDate';
	import type { SwitcherItem } from '../types';

	const { item }: { item: SwitcherItem } = $props();

	const post = $derived(item.post);
</script>

{#if post}
	<div class="flex flex-col gap-3">
		<div>
			<p class="font-medium text-fg">{post.author}</p>
			<p class="text-xs text-fg-muted">
				{item.trail.join(' · ')} · {formatPostDate(post.date)}
			</p>
		</div>
		<p class="text-sm whitespace-pre-line text-fg-muted">{post.text}</p>
		{#if post.tags.length > 0}
			<p class="flex flex-wrap gap-1 text-xs text-accent">
				{#each post.tags as tag (tag)}
					<span>#{tag}</span>
				{/each}
			</p>
		{/if}
		{#if post.media}
			<p class="text-xs text-fg-muted">Includes media</p>
		{/if}
	</div>
{/if}
