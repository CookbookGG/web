<script lang="ts">
	import Prose from '$lib/components/content/Prose.svelte';
	import type { Post } from '$lib/types/posts';
	import { formatPostDate } from '$lib/utils/dates/formatPostDate';
	import PostAuthor from './PostAuthor.svelte';
	import PostTags from './PostTags.svelte';

	const { post, cookbook }: { post: Post; cookbook: string } = $props();
</script>

<article
	id="post-{post.id}"
	class="flex flex-col gap-3 rounded-md border border-border bg-surface p-3 desktop:p-4"
>
	<header class="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
		<PostAuthor author={post.author} />
		<time datetime={post.date} class="text-sm text-fg-muted">{formatPostDate(post.date)}</time>
	</header>
	<Prose html={post.html} as="div" />
	<PostTags {cookbook} tags={post.tags} />
</article>
