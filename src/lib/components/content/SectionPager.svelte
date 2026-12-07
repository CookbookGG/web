<script lang="ts">
	import { Link } from '$lib/ui';
	import type { SectionSummary } from '$lib/types/content';

	const { prev, next }: { prev?: SectionSummary; next?: SectionSummary } = $props();
</script>

<nav class="flex max-w-measure justify-between gap-4" aria-label="Section pager">
	{#if prev}
		<Link href={prev.href}>Previous: {prev.title}</Link>
	{:else}
		<span></span>
	{/if}
	{#if next}
		<Link href={next.href}>Next: {next.title}</Link>
	{/if}
</nav>
