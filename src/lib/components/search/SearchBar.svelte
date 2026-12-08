<script lang="ts">
	import { SearchField } from '$lib/ui';
	import { clipsHref } from '$lib/utils/paths/clipsHrefs';
	import type { ClipsSearch } from './ClipsSearch.svelte';
	import { readQueryParam } from './utils/url/queryParam';

	const { search }: { search: ClipsSearch } = $props();

	const onkeydown = (event: KeyboardEvent): void => {
		if (event.key === 'Enter') event.preventDefault();
		if (event.key === 'Escape') search.clear();
	};

	$effect(() => {
		const initial = readQueryParam();
		if (initial === '') return;
		search.value = initial;
		search.commit(initial);
	});
</script>

<form
	role="search"
	method="get"
	action={clipsHref(search.cookbook)}
	onfocusin={search.ensureIndex}
	class="max-w-md"
>
	<SearchField
		bind:value={() => search.value, search.input}
		label="Search clips"
		placeholder="search #defense #punish"
		{onkeydown}
		onclear={search.clear}
	/>
</form>
