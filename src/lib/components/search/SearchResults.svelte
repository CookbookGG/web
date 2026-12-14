<script lang="ts">
	import { whenVisible } from '$lib/actions/whenVisible';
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
</script>

<PostList {posts} {cookbook} {highlight} />
{#if posts.length < total}
	<div class="min-h-px" {@attach whenVisible(posts.length, onmore)}></div>
{/if}
