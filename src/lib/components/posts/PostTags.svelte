<script lang="ts">
	import type { Highlight } from './types';
	import { Link } from '$lib/ui';
	import { tagHref } from '$lib/utils/paths/clipsHrefs';

	const { cookbook, tags, highlight }: { cookbook: string; tags: string[]; highlight?: Highlight } =
		$props();

	const isMarked = (tag: string): boolean =>
		highlight !== undefined &&
		(highlight.tags.includes(tag) || highlight.terms.some((term) => tag.includes(term)));
</script>

{#if tags.length > 0}
	<ul class="flex flex-wrap gap-x-2 text-sm" aria-label="Tags">
		{#each tags as tag (tag)}
			<li>
				<Link href={tagHref(cookbook, tag)} variant="text" class="inline px-0 py-0"
					>{#if isMarked(tag)}<mark>#{tag}</mark>{:else}#{tag}{/if}</Link
				>
			</li>
		{/each}
	</ul>
{/if}
