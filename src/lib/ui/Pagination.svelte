<script lang="ts">
	import Link from './Link.svelte';
	import type { PaginationProps } from './types';

	const { label, prev, next, pages }: PaginationProps = $props();
</script>

<nav aria-label={label}>
	<ul class="flex flex-wrap items-center justify-center gap-2">
		{#if prev}
			<li><Link href={prev} rel="prev" variant="chip">Previous</Link></li>
		{/if}
		{#each pages as page (page.href)}
			<li><Link href={page.href} current={page.current} variant="chip">{page.label}</Link></li>
		{/each}
		{#if next}
			<li><Link href={next} rel="next" variant="chip">Next</Link></li>
		{/if}
	</ul>
</nav>
