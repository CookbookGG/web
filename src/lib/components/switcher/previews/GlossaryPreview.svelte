<script lang="ts">
	import Prose from '$lib/components/content/Prose.svelte';
	import { glossaryTableHtml } from '$lib/components/glossary/utils/table/glossaryTableHtml';
	import type { SwitcherData, SwitcherItem } from '../types';
	import { highlightTermHtml } from '../utils/glossary/highlightTermHtml';

	const { item, data }: { item: SwitcherItem; data: SwitcherData } = $props();

	const activeSlug = $derived(item.kind === 'term' ? item.href.split('#')[1] : undefined);
	const html = $derived(
		glossaryTableHtml(data.glossary ?? [], {
			activeSlug,
			termHtml: (term) => highlightTermHtml(term, data.query)
		})
	);
</script>

<div
	{@attach (element) => {
		void html;
		element.querySelector('[data-active]')?.scrollIntoView({ block: 'nearest' });
	}}
>
	{#if data.glossary === undefined}
		<p class="text-sm text-fg-muted">Loading…</p>
	{:else}
		<Prose {html} as="div" />
	{/if}
</div>
