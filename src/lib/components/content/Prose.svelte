<script lang="ts">
	import { lazyVideo } from '$lib/actions/lazyVideo';
	import { mediaFallback } from '$lib/actions/mediaFallback';
	import { youtubeFacade } from '$lib/actions/youtubeFacade';

	const { html }: { html: string } = $props();
</script>

<article data-prose {@attach lazyVideo(html)} {@attach mediaFallback(html)} {@attach youtubeFacade}>
	{@html html}
</article>
