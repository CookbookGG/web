<script lang="ts">
	import { Link } from '$lib/ui';
	import type { TagCount } from '$lib/types/posts';
	import { tagHref } from '$lib/utils/paths/clipsHrefs';

	const { cookbook, tags, current }: { cookbook: string; tags: TagCount[]; current?: string } =
		$props();
</script>

{#if tags.length > 0}
	<ul class="flex flex-wrap gap-1.5" aria-label="Top tags">
		{#each tags as { tag, count } (tag)}
			<li>
				<Link href={tagHref(cookbook, tag)} variant="chip" current={tag === current}>
					#{tag} <span class="opacity-70">{count}</span>
				</Link>
			</li>
		{/each}
	</ul>
{/if}
