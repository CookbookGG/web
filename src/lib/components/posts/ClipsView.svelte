<script lang="ts">
	import PageHeader from '$lib/components/content/PageHeader.svelte';
	import type { Crumb } from '$lib/types/content';
	import type { Page, Post, TagCount } from '$lib/types/posts';
	import ClipsPager from './ClipsPager.svelte';
	import PostList from './PostList.svelte';
	import TopTags from './TopTags.svelte';
	import { listingHref } from './utils/feed/listingHref';

	type Props = {
		cookbook: string;
		title: string;
		heading: string;
		page: Page<Post>;
		tags: TagCount[];
		crumbs: Crumb[];
		tag?: string;
	};

	const { cookbook, title, heading, page, tags, crumbs, tag }: Props = $props();
	const hrefOf = $derived(listingHref(cookbook, tag));
</script>

<svelte:head>
	<title>{title}</title>
</svelte:head>

<PageHeader {crumbs} />

<main data-pagefind-ignore class="flex max-w-measure flex-col gap-4">
	<h1 class="text-3xl font-bold">{heading}</h1>
	<TopTags {cookbook} {tags} current={tag} />
	<PostList posts={page.items} {cookbook} />
	<ClipsPager page={page.page} pageCount={page.pageCount} {hrefOf} />
</main>
