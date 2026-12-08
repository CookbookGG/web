<script lang="ts">
	import Prose from '$lib/components/content/Prose.svelte';
	import { Link } from '$lib/ui';
	import type { GlossaryTerm } from '$lib/types/glossary';

	const { entry }: { entry: GlossaryTerm } = $props();
	const also = $derived(entry.aliases.join(', '));
</script>

<div class="flex flex-col gap-1 rounded-md p-2 has-[dt:target]:bg-accent/15">
	<dt id={entry.slug} class="scroll-mt-(--header-height) font-semibold">
		{entry.term}
		{#if also}
			<span class="text-sm font-normal text-fg-muted">Also: {also}</span>
		{/if}
	</dt>
	<dd class="flex flex-col gap-2">
		<Prose html={entry.definitionHtml} as="div" />
		{#if entry.bodyHtml}
			<Prose html={entry.bodyHtml} as="div" />
		{/if}
		{#if entry.see.length > 0}
			<div class="flex flex-wrap items-center gap-x-2 text-sm text-fg-muted">
				<span>See also:</span>
				<ul class="flex flex-wrap gap-x-3">
					{#each entry.see as item (item.href)}
						<li><Link href={item.href} variant="text" class="inline">{item.title}</Link></li>
					{/each}
				</ul>
			</div>
		{/if}
	</dd>
</div>
