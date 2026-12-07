<script lang="ts">
	import CookbookOutline from '$lib/components/content/CookbookOutline.svelte';
	import ClipsView from '$lib/components/posts/ClipsView.svelte';

	const { data } = $props();
</script>

{#if data.clips}
	<ClipsView {...data.clips} />
{:else}
	<CookbookOutline nav={data.nav} />
{/if}
