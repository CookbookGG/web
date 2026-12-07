<script lang="ts">
	import { lazyVideo } from '$lib/actions/lazyVideo';

	const { html }: { html: string } = $props();
</script>

<article data-prose {@attach lazyVideo(html)}>{@html html}</article>
