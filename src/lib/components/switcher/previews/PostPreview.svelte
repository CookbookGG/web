<script lang="ts">
	import { formatPostDate } from '$lib/utils/dates/formatPostDate';
	import type { SwitcherItem } from '../types';
	import PostMedia from './PostMedia.svelte';

	const { item }: { item: SwitcherItem } = $props();

	const post = $derived(item.post);
</script>

{#if post}
	<div class="flex flex-col gap-3">
		{#if post.media}
			<PostMedia media={post.media} itemKey={item.key} />
		{/if}
		<div>
			<p class="font-medium text-fg">{post.author}</p>
			<p class="text-xs text-fg-muted">
				{item.trail.join(' / ')} · {formatPostDate(post.date)}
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
	</div>
{/if}
