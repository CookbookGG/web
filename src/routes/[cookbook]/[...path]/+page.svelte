<script lang="ts">
	import FolderView from '$lib/components/content/FolderView.svelte';
	import HeadHtml from '$lib/components/meta/HeadHtml.svelte';
	import SectionView from '$lib/components/content/SectionView.svelte';

	const { data } = $props();
</script>

<HeadHtml html={data.head} />

{#if data.kind === 'page'}
	<SectionView section={data.section} crumbs={data.crumbs} />
{:else}
	<FolderView folder={data.folder} crumbs={data.crumbs} />
{/if}
