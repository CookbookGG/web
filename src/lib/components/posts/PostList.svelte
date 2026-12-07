<script lang="ts">
	import type { Post } from '$lib/types/posts';
	import type { Highlight } from './types';
	import PostItem from './PostItem.svelte';

	const { posts, cookbook, highlight }: { posts: Post[]; cookbook: string; highlight?: Highlight } =
		$props();
</script>

<ol class="flex flex-col gap-10">
	{#each posts as post (post.id)}
		<li><PostItem {post} {cookbook} {highlight} /></li>
	{/each}
</ol>
