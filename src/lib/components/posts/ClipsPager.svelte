<script lang="ts">
	import { Pagination } from '$lib/ui';
	import { pageHrefs } from './utils/feed/pageHrefs';

	const {
		page,
		pageCount,
		hrefOf
	}: { page: number; pageCount: number; hrefOf: (page: number) => string } = $props();
	const hrefs = $derived(pageHrefs(page, pageCount, hrefOf));
</script>

{#if pageCount > 1}
	<Pagination label="Clips pages" {...hrefs} />
{/if}
