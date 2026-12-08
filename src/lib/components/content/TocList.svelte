<script lang="ts">
	import type { TocNode } from './utils/toc/nestHeadings';
	import TocList from './TocList.svelte';

	const { nodes, nested = false }: { nodes: TocNode[]; nested?: boolean } = $props();
</script>

<ul class={['flex flex-col gap-1 text-sm', nested && 'ml-2 border-l border-border pl-1']}>
	{#each nodes as { heading, children } (heading.id)}
		<li>
			<a
				href="#{heading.id}"
				class="block truncate rounded-md px-2 py-1 text-fg-muted hover:text-fg aria-[current=location]:bg-surface-raised aria-[current=location]:text-fg"
			>
				{heading.text}
			</a>
			{#if children.length > 0}
				<TocList nodes={children} nested />
			{/if}
		</li>
	{/each}
</ul>
