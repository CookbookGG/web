<script lang="ts">
	import { Avatar, Icon } from '$lib/ui';
	import { initialsFromTitle } from '$lib/utils/strings/initialsFromTitle';
	import Highlighted from './Highlighted.svelte';
	import type { SwitcherItem } from './types';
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

	const iconByKind = {
		folder: 'folder',
		page: 'file',
		post: 'clips',
		glossary: 'glossary',
		term: 'glossary'
	} as const;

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
			<Avatar size="sm" variant="icon" src={item.avatar} fallback={initialsFromTitle(item.title)} />
		{:else}
			<Icon name={iconByKind[item.kind]} />
		{/if}
	</span>
	<span class="min-w-0 flex-1">
		<span class="block truncate text-sm leading-6 text-fg">
			<Highlighted text={item.title} {query} />
		</span>
		<span class="block truncate text-xs leading-4 text-fg-muted">{secondary}</span>
	</span>
</span>
