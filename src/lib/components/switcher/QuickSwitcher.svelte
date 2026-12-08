<script lang="ts">
	import { page } from '$app/state';
	import { getDrawer } from '$lib/ui';
	import { CommandPalette } from '$lib/ui/command';
	import { guidesProvider } from './providers/guides';
	import { previewByKind } from './previews';
	import SwitcherOption from './SwitcherOption.svelte';
	import { createSwitcher } from './switcher.svelte';
	import type { SwitcherData, SwitcherItem } from './types';
	import { safeLocalStorage } from '$lib/utils/storage/safeLocalStorage';
	import { readRecent } from './utils/recent/readRecent';
	import { countPages } from './utils/scope/countPages';
	import { crumbsOf } from './utils/scope/crumbsOf';
	import { isDrillable } from './utils/scope/isDrillable';
	import { scopeAtCrumb } from './utils/scope/scopeAtCrumb';
	import { scopeFor } from './utils/scope/scopeFor';
	import { goToHref, openInNewTab } from './utils/navigate/goToHref';
	import { listResults } from './utils/results/listResults';
	import { statusText } from './utils/results/statusText';

	const PREVIEW_DELAY_MS = 120;
	const HINT =
		'Arrow keys or Tab to move, Right arrow to enter a folder, Left arrow or Backspace to go up, Enter to open, Ctrl or Cmd+Enter for a new tab, Escape to close';

	let { open = $bindable(false), cookbook }: { open?: boolean; cookbook?: string } = $props();

	const drawer = getDrawer();
	const currentHref = $derived(page.url.pathname);
	const switcher = createSwitcher(guidesProvider);

	let query = $state('');
	let activeIndex = $state(0);
	let folders = $state.raw<SwitcherItem[]>([]);

	const recent = $derived(open ? readRecent(safeLocalStorage()) : []);
	const items = $derived(
		[...switcher.items, ...switcher.posts].filter(
			(item) => cookbook === undefined || item.cookbook === cookbook
		)
	);
	const pageCounts = $derived(countPages(items));
	const cookbookItem = $derived(
		items.find((item) => item.kind === 'cookbook' && item.cookbook === cookbook)
	);
	const scope = $derived(cookbookItem ? [cookbookItem, ...folders] : []);
	const results = $derived(listResults({ query, items, recent, currentHref, scope }));
	const activeItem = $derived(results.items[activeIndex]);
	const data: SwitcherData = $derived({
		items: switcher.items,
		shard: activeItem ? switcher.shards[activeItem.cookbook] : undefined
	});
	const status = $derived(
		statusText(
			switcher.status,
			results.items.length,
			scope.map((item) => item.title)
		)
	);

	const setFolders = (next: SwitcherItem[]): void => {
		folders = next;
		activeIndex = 0;
	};

	const drillInto = (entry: SwitcherItem): void => {
		query = '';
		setFolders(scopeFor(items, entry).slice(1));
	};

	const setOpen = (next: boolean): void => {
		open = next;
		if (next) return;
		query = '';
		activeIndex = 0;
		folders = [];
	};

	const select = (entry: SwitcherItem, target: 'self' | 'blank'): void => {
		if (target === 'blank') return openInNewTab(entry.href);
		setOpen(false);
		void goToHref(entry.href);
	};

	$effect(() => {
		if (open) drawer.hide();
	});

	$effect(() => {
		switcher.start();
		if (cookbook !== undefined) switcher.ensureShard(cookbook);
	});

	$effect(() => {
		if (cookbook !== undefined && query.trim() !== '') switcher.ensurePosts(cookbook);
	});

	$effect(() => {
		const target = activeItem?.cookbook;
		if (target === undefined) return;
		const timer = setTimeout(() => switcher.ensureShard(target), PREVIEW_DELAY_MS);
		return () => clearTimeout(timer);
	});
</script>

<CommandPalette
	bind:open={() => open, setOpen}
	bind:query
	bind:activeIndex
	label="Go to"
	placeholder={cookbook === undefined ? 'Search cookbooks' : 'Search guides and clips'}
	items={results.items}
	keyOf={(entry) => entry.key}
	hrefOf={(entry) => entry.href}
	onselect={select}
	{status}
	heading={results.heading}
	hint={HINT}
	crumbs={crumbsOf(scope)}
	oncrumb={(index) => setFolders(scopeAtCrumb(scope, index).slice(1))}
	drillable={isDrillable}
	ondrill={drillInto}
	onascend={() => setFolders(folders.slice(0, -1))}
>
	{#snippet item(entry)}
		<SwitcherOption item={entry} {query} scopeHref={scope[scope.length - 1]?.href} {pageCounts} />
	{/snippet}
	{#snippet preview(entry)}
		{@const Preview = previewByKind[entry.kind]}
		<Preview item={entry} {data} />
	{/snippet}
	{#snippet empty()}
		<p class="px-4 py-3 text-sm text-fg-muted">
			{#if switcher.status === 'loading'}
				Loading…
			{:else if switcher.status === 'error'}
				The index could not be loaded.
			{:else}
				No results for "{query}".
			{/if}
		</p>
	{/snippet}
</CommandPalette>
