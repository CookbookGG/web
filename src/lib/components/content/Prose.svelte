<script lang="ts">
	import { glossaryTooltips } from '$lib/components/glossary/glossaryTooltips';
	import { lazyVideo } from '$lib/actions/lazyVideo';
	import { mediaFallback } from '$lib/actions/mediaFallback';
	import { youtubeFacade } from '$lib/actions/youtubeFacade';

	const { html, as = 'article' }: { html: string; as?: 'article' | 'div' } = $props();
</script>

<svelte:element
	this={as}
	data-prose
	{@attach lazyVideo(html)}
	{@attach mediaFallback(html)}
	{@attach youtubeFacade}
	{@attach glossaryTooltips(html)}
>
	{@html html}
</svelte:element>
