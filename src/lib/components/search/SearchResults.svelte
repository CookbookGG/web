<script lang="ts">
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
</script>

<PostList {posts} {cookbook} {highlight} />
{#if posts.length < total}
	<div class="flex justify-center">
		<Button variant="ghost" onclick={onmore}>Show more</Button>
	</div>
{/if}
