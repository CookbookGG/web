<script lang="ts">
	import { formatPostDate } from '$lib/utils/dates/formatPostDate';
	import Highlighted from '../Highlighted.svelte';
	import type { SwitcherData, SwitcherItem } from '../types';
	import PostMedia from './PostMedia.svelte';

	const { item, data }: { item: SwitcherItem; data: SwitcherData } = $props();

	const post = $derived(item.post);
</script>

{#if post}
	<div class="flex flex-col gap-3">
		{#if post.media}
			<PostMedia media={post.media} itemKey={item.key} />
		{/if}
		<div>
			<p class="font-medium text-fg"><Highlighted text={post.author} query={data.query} /></p>
			<p class="text-xs text-fg-muted">
				{item.trail.join(' / ')} · {formatPostDate(post.date)}
			</p>
		</div>
		<p class="text-sm whitespace-pre-line text-fg-muted">
			<Highlighted text={post.text} query={data.query} />
		</p>
		{#if post.tags.length > 0}
			<p class="flex flex-wrap gap-1 text-xs text-accent">
				{#each post.tags as tag (tag)}
					<span><Highlighted text={`#${tag}`} query={data.query} /></span>
				{/each}
			</p>
		{/if}
	</div>
{/if}
