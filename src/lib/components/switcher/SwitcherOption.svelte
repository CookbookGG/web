<script lang="ts">
	import { Avatar, Icon } from '$lib/ui';
	import { initialsFromTitle } from '$lib/utils/strings/initialsFromTitle';
	import type { SwitcherItem } from './types';
	import { highlightRanges } from './utils/highlight/highlightRanges';
	import { queryTokens } from './utils/highlight/queryTokens';
	import { splitByRanges } from './utils/highlight/splitByRanges';
	import { matchingTags } from './utils/posts/matchingTags';
	import { secondaryText } from './utils/results/secondaryText';

	const {
		item,
		query,
		scopeHref,
		pageCounts
	}: {
		item: SwitcherItem;
		query: string;
		scopeHref?: string;
		pageCounts: ReadonlyMap<string, number>;
	} = $props();

	const iconByKind = { folder: 'folder', page: 'file', post: 'clips' } as const;

	const segments = $derived(
		splitByRanges(item.title, highlightRanges(item.title, queryTokens(query)))
	);
	const secondary = $derived(
		secondaryText(item, {
			tags: item.post ? matchingTags(item.post.tags, query) : [],
			scopeHref,
			pageCounts
		})
	);
</script>

<span class="flex min-w-0 items-start gap-3">
	<span class="flex size-6 shrink-0 items-center justify-center text-fg-muted">
		{#if item.kind === 'cookbook'}
			<Avatar size="sm" src={item.avatar} fallback={initialsFromTitle(item.title)} />
		{:else}
			<Icon name={iconByKind[item.kind]} />
		{/if}
	</span>
	<span class="min-w-0 flex-1">
		<span class="block truncate text-sm leading-6 text-fg">
			{#each segments as segment, index (index)}
				{#if segment.match}
					<mark class="bg-transparent font-semibold text-accent">{segment.text}</mark>
				{:else}
					{segment.text}
				{/if}
			{/each}
		</span>
		<span class="block truncate text-xs leading-4 text-fg-muted">{secondary}</span>
	</span>
</span>
