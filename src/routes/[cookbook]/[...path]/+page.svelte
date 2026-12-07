<script lang="ts">
	import FolderView from '$lib/components/content/FolderView.svelte';
	import SectionView from '$lib/components/content/SectionView.svelte';

	const { data } = $props();
</script>

{#if data.kind === 'page'}
	<SectionView section={data.section} neighbours={data.neighbours} />
{:else}
	<FolderView folder={data.folder} />
{/if}
