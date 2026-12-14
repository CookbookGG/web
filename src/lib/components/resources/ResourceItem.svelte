<script lang="ts">
	import type { Resource } from '$lib/types/resources';
	import BrandIcon from './BrandIcon.svelte';
	import { trackResourceClick } from './utils/analytics/trackResourceClick';

	const { resource, cookbook }: { resource: Resource; cookbook: string } = $props();
	const track = () => trackResourceClick(cookbook, resource.title);
</script>

<li class="flex flex-col gap-1 rounded-md border border-border px-4 py-3">
	<div class="flex flex-wrap items-center gap-x-3">
		<BrandIcon host={resource.host} />
		<a
			href={resource.url}
			target="_blank"
			rel="external noopener noreferrer"
			onclick={track}
			onauxclick={track}
			class="font-semibold underline-offset-4 outline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-accent"
		>
			{resource.title}<span class="sr-only"> (opens in a new tab)</span>
		</a>
		<span class="text-xs text-fg-muted">{resource.host}</span>
	</div>
	{#if resource.description}
		<p class="text-sm text-fg-muted">{resource.description}</p>
	{/if}
</li>
