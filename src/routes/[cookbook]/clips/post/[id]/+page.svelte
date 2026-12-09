<script lang="ts">
	import HeadHtml from '$lib/components/meta/HeadHtml.svelte';
	import PostItem from '$lib/components/posts/PostItem.svelte';
	import { ShellHeader } from '$lib/ui';

	const { data } = $props();
</script>

<svelte:head>
	<title>{data.title}</title>
</svelte:head>

<HeadHtml html={data.head} />

<ShellHeader />

<main data-pagefind-ignore>
	<h1 class="sr-only">{data.title}</h1>
	<div class="mx-auto flex max-w-measure flex-col pt-6">
		{#key data.post.id}
			<PostItem post={data.post} cookbook={data.cookbook} />
		{/key}
	</div>
</main>
