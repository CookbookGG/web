<script lang="ts">
	import Prose from '$lib/components/content/Prose.svelte';
	import { Avatar } from '$lib/ui';
	import type { Post } from '$lib/types/posts';
	import { formatPostDate } from '$lib/utils/dates/formatPostDate';
	import { postHref } from '$lib/utils/paths/postHrefs';
	import { highlightHtml } from '$lib/components/search/utils/highlight/highlightHtml';
	import type { Highlight } from './types';
	import PostAuthor from './PostAuthor.svelte';
	import PostPermalink from './PostPermalink.svelte';
	import PostTags from './PostTags.svelte';

	const { post, cookbook, highlight }: { post: Post; cookbook: string; highlight?: Highlight } =
		$props();
	const html = $derived(highlight ? highlightHtml(post.html, highlight.terms) : post.html);
</script>

<article id="post-{post.id}" class="flex min-w-0 gap-3 wrap-anywhere">
	<Avatar src={post.author.avatar} fallback={post.author.initials} seed={post.author.name} />
	<div class="flex min-w-0 flex-1 flex-col gap-1">
		<header class="flex flex-wrap items-baseline gap-x-3">
			<PostAuthor author={post.author} />
			<time datetime={post.date} class="text-xs text-fg-muted">{formatPostDate(post.date)}</time>
			<PostPermalink href={postHref(cookbook, post.id)} />
		</header>
		<PostTags {cookbook} tags={post.tags} {highlight} />
		<Prose {html} as="div" />
		{#if post.source}
			<p class="text-xs text-fg-muted">{post.source}</p>
		{/if}
	</div>
</article>
