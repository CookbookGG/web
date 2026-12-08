<script lang="ts">
	import Prose from '$lib/components/content/Prose.svelte';
	import type { GlossaryTerm } from '$lib/types/glossary';

	const { terms }: { terms: GlossaryTerm[] } = $props();
</script>

<div data-prose>
	<table>
		<thead>
			<tr>
				<th scope="col">Term</th>
				<th scope="col">Definition</th>
			</tr>
		</thead>
		<tbody>
			{#each terms as entry (entry.slug)}
				<tr id={entry.slug} class="scroll-mt-(--header-height) target:bg-accent/15">
					<th scope="row" class="align-top font-semibold whitespace-nowrap">{entry.term}</th>
					<td>
						<Prose html={entry.definitionHtml} as="div" />
						{#if entry.bodyHtml}
							<Prose html={entry.bodyHtml} as="div" />
						{/if}
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>
