<script lang="ts">
	import ListingMeta from '$lib/components/meta/ListingMeta.svelte';
	import PageHeader from '$lib/components/content/PageHeader.svelte';
	import type { Crumb } from '$lib/types/content';
	import type { Page, Post, TagCount } from '$lib/types/posts';
	import ClipsPager from './ClipsPager.svelte';
	import PostList from './PostList.svelte';
	import TopTags from './TopTags.svelte';
	import { pageJsonHref } from '$lib/utils/paths/clipsHrefs';
	import { listingHref } from './utils/feed/listingHref';
	import { pageHrefs } from './utils/feed/pageHrefs';

	type Props = {
		cookbook: string;
		title: string;
		heading: string;
		page: Page<Post>;
		tags: TagCount[];
		crumbs: Crumb[];
		tag?: string;
		thin?: boolean;
		appended?: number;
	};

	let {
		cookbook,
		title,
		heading,
		page,
		tags,
		crumbs,
		tag,
		thin = false,
		appended = $bindable(0)
	}: Props = $props();
	const hrefOf = $derived(listingHref(cookbook, tag));
	const jsonHrefOf = $derived((n: number) => pageJsonHref(cookbook, n, tag));
	const hrefs = $derived(pageHrefs(page.page, page.pageCount, hrefOf));
	const noindex = $derived(tag !== undefined && (thin || page.page >= 2));
	const description = $derived(`${heading}, page ${page.page} of ${page.pageCount}`);
</script>

<svelte:head>
	<title>{title}</title>
</svelte:head>

<ListingMeta href={hrefOf(page.page)} {description} prev={hrefs.prev} next={hrefs.next} {noindex} />

<PageHeader {crumbs} />

<main data-pagefind-ignore class="flex max-w-measure flex-col gap-4">
	<h1 class="text-3xl font-bold">{heading}</h1>
	<TopTags {cookbook} {tags} current={tag} />
	<PostList posts={page.items} {cookbook} />
	{#key hrefOf(page.page)}
		<ClipsPager
			{cookbook}
			page={page.page}
			pageCount={page.pageCount}
			{hrefOf}
			{jsonHrefOf}
			bind:appended
		/>
	{/key}
</main>
