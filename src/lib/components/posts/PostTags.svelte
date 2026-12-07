<script lang="ts">
	import { Link } from '$lib/ui';
	import { tagHref } from '$lib/utils/paths/clipsHrefs';

	const { cookbook, tags }: { cookbook: string; tags: string[] } = $props();
</script>

{#if tags.length > 0}
	<ul class="flex flex-wrap gap-1.5" aria-label="Tags">
		{#each tags as tag (tag)}
			<li><Link href={tagHref(cookbook, tag)} variant="chip">#{tag}</Link></li>
		{/each}
	</ul>
{/if}
