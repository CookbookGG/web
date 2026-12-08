<script lang="ts">
	import GlossaryEntry from './GlossaryEntry.svelte';
	import type { LetterGroup } from './utils/letters/groupByLetter';

	const { group }: { group: LetterGroup } = $props();
</script>

<section aria-labelledby={group.id} class="flex flex-col gap-2">
	<h2 id={group.id} class="scroll-mt-(--header-height) text-xl font-bold">{group.letter}</h2>
	<dl class="flex flex-col gap-2">
		{#each group.terms as entry (entry.slug)}
			<GlossaryEntry {entry} />
		{/each}
	</dl>
</section>
