<script lang="ts">
	import { hideWhenScripted } from '$lib/actions/hideWhenScripted';
	import { whenVisible } from '$lib/actions/whenVisible';
	import { Button, Pagination } from '$lib/ui';
	import type { Post } from '$lib/types/posts';
	import PostList from './PostList.svelte';
	import { appendPage } from './utils/feed/appendPage';
	import { fetchPageJson } from './utils/feed/fetchPageJson';
	import { pageHrefs } from './utils/feed/pageHrefs';

	type Props = {
		cookbook: string;
		page: number;
		pageCount: number;
		hrefOf: (page: number) => string;
		jsonHrefOf: (page: number) => string;
		appended?: number;
	};

	let { cookbook, page, pageCount, hrefOf, jsonHrefOf, appended = $bindable(0) }: Props = $props();

	let extra = $state.raw<Post[]>([]);
	let loadedPages = $state(0);
	let status = $state<'idle' | 'loading' | 'error'>('idle');
	const controller = new AbortController();

	const lastPage = $derived(page + loadedPages);
	const hasMore = $derived(lastPage < pageCount);
	const autoActive = $derived(hasMore && status === 'idle');
	const hrefs = $derived(pageHrefs(lastPage, pageCount, hrefOf));

	const loadNext = async (): Promise<void> => {
		status = 'loading';
		try {
			const posts = await fetchPageJson(jsonHrefOf(lastPage + 1), controller.signal);
			extra = appendPage(extra, posts);
			loadedPages += 1;
			status = 'idle';
		} catch {
			status = controller.signal.aborted ? 'idle' : 'error';
		}
	};

	const requestMore = (): void => {
		appended = Math.max(appended, loadedPages + 1);
	};

	const retry = (): void => {
		status = 'idle';
	};

	$effect(() => {
		if (status === 'idle' && hasMore && loadedPages < appended) void loadNext();
	});

	$effect(() => () => controller.abort());
</script>

{#if extra.length > 0}
	<PostList posts={extra} {cookbook} />
{/if}

<div
	class="flex min-h-px flex-col items-center gap-3"
	{@attach autoActive ? whenVisible(loadedPages, requestMore) : undefined}
>
	{#if status === 'error'}
		<p role="alert" class="text-sm text-fg-muted">Couldn't load, try again</p>
		<Button variant="ghost" onclick={retry}>Try again</Button>
	{:else if status === 'loading'}
		<p class="text-sm text-fg-muted" aria-live="polite">Loading more clips</p>
	{/if}
	{#if pageCount > 1}
		<div {@attach hideWhenScripted}>
			<Pagination label="Clips pages" {...hrefs} />
		</div>
	{/if}
</div>
