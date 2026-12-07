<script lang="ts">
	import { isPlainPrimaryClick } from '$lib/actions/utils/youtube/isPlainPrimaryClick';
	import type { ClipsSearch } from '$lib/components/search/ClipsSearch.svelte';
	import { Disclosure, Link } from '$lib/ui';
	import type { TagCount } from '$lib/types/posts';
	import { tagHref } from '$lib/utils/paths/clipsHrefs';
	import { tagRows } from './utils/tags/tagRows';

	const { cookbook, tags, search }: { cookbook: string; tags: TagCount[]; search: ClipsSearch } =
		$props();

	const rows = $derived(
		tagRows(
			tags,
			search.selectedTags,
			search.active && search.status === 'ready' ? search.remainingTags : undefined
		)
	);

	const toggle =
		(tag: string) =>
		(event: MouseEvent): void => {
			if (!isPlainPrimaryClick(event)) return;
			event.preventDefault();
			search.toggleTag(tag);
		};
</script>

<Disclosure expandAt="wide" chevron={false} summaryClass="px-3 py-2 text-sm font-medium">
	{#snippet summary()}
		Tags
	{/snippet}
	<nav aria-label="Top tags" class="px-1 pb-2">
		<ul class="flex flex-col gap-1.5">
			{#each rows as { tag, count, selected, empty } (tag)}
				<li>
					<Link
						href={tagHref(cookbook, tag)}
						pressed={selected}
						onclick={toggle(tag)}
						class={[
							'flex items-center justify-between gap-2 px-2 py-1 text-sm',
							empty && 'opacity-50'
						]}
					>
						<span class="truncate">#{tag}</span>
						{#if count !== undefined}
							<span class="opacity-70">{count}</span>
						{/if}
					</Link>
				</li>
			{/each}
		</ul>
	</nav>
</Disclosure>
