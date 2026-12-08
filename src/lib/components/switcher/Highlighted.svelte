<script lang="ts">
	import { highlightRanges } from './utils/highlight/highlightRanges';
	import { queryTokens } from './utils/highlight/queryTokens';
	import { splitByRanges } from './utils/highlight/splitByRanges';

	const { text, query }: { text: string; query: string } = $props();

	const segments = $derived(splitByRanges(text, highlightRanges(text, queryTokens(query))));
</script>

{#each segments as segment, index (index)}
	{#if segment.match}
		<mark class="bg-transparent font-semibold text-accent">{segment.text}</mark>
	{:else}
		{segment.text}
	{/if}
{/each}
