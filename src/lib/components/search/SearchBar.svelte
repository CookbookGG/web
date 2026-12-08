<script lang="ts">
	import { getHotkeys } from '$lib/hotkeys';
	import { SearchField } from '$lib/ui';
	import { clipsHref } from '$lib/utils/paths/clipsHrefs';
	import type { ClipsSearch } from './ClipsSearch.svelte';
	import { focusClipsSearch } from './utils/focus/focusClipsSearch';
	import { readQueryParam } from './utils/url/queryParam';

	const { search }: { search: ClipsSearch } = $props();

	const hotkeys = getHotkeys();

	let form = $state<HTMLFormElement>();

	const clearWhenFilled = (event: KeyboardEvent): void => {
		if (search.value === '') return;
		event.preventDefault();
		search.clear();
	};

	const onkeydown = (event: KeyboardEvent): void => {
		if (event.key === 'Enter') event.preventDefault();
		if (event.key === 'Escape') clearWhenFilled(event);
	};

	$effect(() => hotkeys.register('search.focus', () => focusClipsSearch(form)));

	$effect(() => {
		const initial = readQueryParam();
		if (initial === '') return;
		search.value = initial;
		search.commit(initial);
	});
</script>

<form
	bind:this={form}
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
