<script lang="ts">
	import { Avatar, Icon } from '$lib/ui';
	import { initialsFromTitle } from '$lib/utils/strings/initialsFromTitle';
	import type { SwitcherItem } from './types';

	const { item }: { item: SwitcherItem } = $props();
</script>

<span class="flex min-w-0 items-center gap-2">
	{#if item.kind === 'cookbook'}
		<Avatar size="sm" src={item.avatar} fallback={initialsFromTitle(item.title)} />
	{:else}
		<Icon name={item.kind === 'folder' ? 'folder' : 'file'} class="text-fg-muted" />
	{/if}
	<span class="min-w-0 flex-1">
		<span class="block truncate">{item.title}</span>
		{#if item.trail.length > 0}
			<span class="block truncate text-xs text-fg-muted">{item.trail.join(' › ')}</span>
		{/if}
	</span>
</span>
