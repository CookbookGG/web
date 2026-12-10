<script lang="ts">
	import { whenVisible } from '$lib/actions/whenVisible';
	import { AUTO_APPEND_PAGES, POSTS_PER_PAGE } from '$lib/config/clips';
	import { Button } from '$lib/ui';
	import PostList from '$lib/components/posts/PostList.svelte';
	import type { Post } from '$lib/types/posts';
	import type { Highlight } from '$lib/components/posts/types';

	type Props = {
		cookbook: string;
		posts: Post[];
		total: number;
		highlight: Highlight;
		onmore: () => void;
	};

	const { cookbook, posts, total, highlight, onmore }: Props = $props();

	const appendedPages = $derived(Math.ceil(posts.length / POSTS_PER_PAGE) - 1);
	const autoActive = $derived(posts.length < total && appendedPages < AUTO_APPEND_PAGES);
</script>

<PostList {posts} {cookbook} {highlight} />
{#if posts.length < total}
	<div
		class="flex min-h-px justify-center"
		{@attach autoActive ? whenVisible(posts.length, onmore) : undefined}
	>
		{#if !autoActive}
			<Button variant="ghost" onclick={onmore}>Load more</Button>
		{/if}
	</div>
{/if}
