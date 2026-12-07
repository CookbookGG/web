<script lang="ts">
	import type { ClipsSearch } from './ClipsSearch.svelte';
	import SearchResults from './SearchResults.svelte';

	const { search }: { search: ClipsSearch } = $props();
</script>

<p class={search.message === '' ? 'sr-only' : 'text-sm text-fg-muted'} aria-live="polite">
	{search.message}
</p>

{#if search.active && search.status === 'ready'}
	{#if search.matches.length === 0}
		<p>No clips match "{search.committed}"</p>
	{:else}
		<SearchResults
			cookbook={search.cookbook}
			posts={search.matches.slice(0, search.shown)}
			total={search.matches.length}
			highlight={{ terms: search.terms, tags: search.selectedTags }}
			onmore={search.showMore}
		/>
	{/if}
{/if}
