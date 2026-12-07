<script lang="ts">
	import ListingMeta from '$lib/components/meta/ListingMeta.svelte';
	import { ClipsSearch } from '$lib/components/search/ClipsSearch.svelte';
	import SearchBar from '$lib/components/search/SearchBar.svelte';
	import SearchPanel from '$lib/components/search/SearchPanel.svelte';
	import type { Page, Post, TagCount } from '$lib/types/posts';
	import { AsideLayout, ShellHeader } from '$lib/ui';
	import { pageJsonHref } from '$lib/utils/paths/clipsHrefs';
	import ClipsPager from './ClipsPager.svelte';
	import ClipsTags from './ClipsTags.svelte';
	import PostList from './PostList.svelte';
	import { listingHref } from './utils/feed/listingHref';
	import { pageHrefs } from './utils/feed/pageHrefs';

	type Props = {
		cookbook: string;
		title: string;
		heading: string;
		page: Page<Post>;
		tags: TagCount[];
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
		tag,
		thin = false,
		appended = $bindable(0)
	}: Props = $props();

	const search = $derived(new ClipsSearch(cookbook, tag === undefined ? '' : `#${tag}`));
	$effect.pre(() => {
		void search.generation;
		appended = 0;
	});

	$effect(() => {
		if (search.generation > 0) window.scrollTo({ top: 0, behavior: 'instant' });
	});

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

{#snippet aside()}
	<ClipsTags {cookbook} {tags} {search} />
{/snippet}

<ShellHeader>
	<div class="desktop:ps-10">
		<SearchBar {search} />
	</div>
</ShellHeader>

<main data-pagefind-ignore>
	<AsideLayout {aside}>
		{#snippet header()}
			<h1 class="sr-only">{heading}</h1>
		{/snippet}
		<div class="flex max-w-measure flex-col gap-4">
			<SearchPanel {search} />
			<div hidden={search.active}>
				<div class="flex flex-col gap-4">
					<PostList posts={page.items} {cookbook} />
					{#key `${hrefOf(page.page)}#${search.generation}`}
						<ClipsPager
							{cookbook}
							page={page.page}
							pageCount={page.pageCount}
							{hrefOf}
							{jsonHrefOf}
							bind:appended
						/>
					{/key}
				</div>
			</div>
		</div>
	</AsideLayout>
</main>
