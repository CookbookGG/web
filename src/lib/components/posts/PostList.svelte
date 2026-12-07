<script lang="ts">
	import type { Post } from '$lib/types/posts';
	import PostItem from './PostItem.svelte';

	const { posts, cookbook }: { posts: Post[]; cookbook: string } = $props();
</script>

<ol class="flex flex-col gap-4">
	{#each posts as post (post.id)}
		<li><PostItem {post} {cookbook} /></li>
	{/each}
</ol>
