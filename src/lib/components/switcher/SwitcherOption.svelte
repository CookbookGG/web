<script lang="ts">
	import { Avatar, Icon } from '$lib/ui';
	import { formatPostDate } from '$lib/utils/dates/formatPostDate';
	import { initialsFromTitle } from '$lib/utils/strings/initialsFromTitle';
	import type { SwitcherItem } from './types';
	import { matchingTags } from './utils/posts/matchingTags';

	const { item, query }: { item: SwitcherItem; query: string } = $props();

	const secondary = $derived(
		item.post
			? [...item.trail, item.post.author, formatPostDate(item.post.date)].join(' · ')
			: item.trail.join(' › ')
	);
	const tags = $derived(item.post ? matchingTags(item.post.tags, query) : []);
</script>

<span class="flex min-w-0 items-center gap-2">
	{#if item.kind === 'cookbook'}
		<Avatar size="sm" src={item.avatar} fallback={initialsFromTitle(item.title)} />
	{:else}
		<Icon
			name={item.kind === 'folder' ? 'folder' : item.kind === 'post' ? 'clips' : 'file'}
			class="text-fg-muted"
		/>
	{/if}
	<span class="min-w-0 flex-1">
		<span class="block truncate">{item.title}</span>
		{#if secondary !== ''}
			<span class="block truncate text-xs text-fg-muted">{secondary}</span>
		{/if}
		{#if tags.length > 0}
			<span class="block truncate text-xs text-fg-muted">
				{tags.map((tag) => `#${tag}`).join(' ')}
			</span>
		{/if}
	</span>
</span>
