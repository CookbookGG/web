<script lang="ts">
	import Prose from '$lib/components/content/Prose.svelte';
	import type { GlossaryTerm } from '$lib/types/glossary';
	import { glossaryTableHtml } from './utils/table/glossaryTableHtml';

	const { terms }: { terms: GlossaryTerm[] } = $props();
	const html = $derived(glossaryTableHtml(terms));
</script>

<Prose {html} />
