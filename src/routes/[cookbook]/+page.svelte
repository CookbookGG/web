<script lang="ts">
	import { AppendedPages } from '$lib/components/posts/utils/feed/appendedPages.svelte';
	import CookbookOutline from '$lib/components/content/CookbookOutline.svelte';
	import HeadHtml from '$lib/components/meta/HeadHtml.svelte';
	import ClipsView from '$lib/components/posts/ClipsView.svelte';

	const { data } = $props();
	const appended = new AppendedPages();
	export const snapshot = appended.snapshot;

	$effect.pre(() => {
		void [data.clips?.cookbook, data.clips?.tag, data.clips?.page.page];
		appended.count = 0;
	});
</script>

<HeadHtml html={data.head} />

{#if data.clips}
	<ClipsView {...data.clips} bind:appended={appended.count} />
{:else}
	<CookbookOutline nav={data.nav} />
{/if}
