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
	let path = $state.raw<SwitcherItem[]>();

	const recent = $derived(open ? readRecent(safeLocalStorage()) : []);
	const items = $derived([...switcher.items, ...switcher.posts, ...switcher.terms]);
	const pageCounts = $derived(countPages(items));
	const defaultScope = $derived(
		items.filter((item) => item.kind === 'cookbook' && item.cookbook === cookbook)
	);
	const scope = $derived(path ?? defaultScope);
	const results = $derived(listResults({ query, items, recent, currentHref, scope }));
	const activeItem = $derived(results.items[activeIndex]);
	const data: SwitcherData = $derived({
		items: switcher.items,
		query,
		shard: activeItem ? switcher.shards[activeItem.cookbook] : undefined,
		glossary: activeItem ? switcher.glossaries[activeItem.cookbook] : undefined
	});
	const status = $derived(
		statusText(
			switcher.status,
			results,
			scope.map((item) => item.title)
		)
	);

	const postsPending = $derived(
		query.trim() !== '' && scope.length > 0 && !switcher.postsLoaded.includes(scope[0].cookbook)
	);
	const sectionOf = (entry: SwitcherItem): string =>
		entry.kind === 'post' ? `Posts · ${results.posts}` : `Guides · ${results.guides}`;

	const setPath = (next: SwitcherItem[]): void => {
		path = next;
		activeIndex = 0;
	};

	const drillInto = (entry: SwitcherItem): void => {
		query = '';
		setPath(scopeFor(items, entry));
	};

	const setOpen = (next: boolean): void => {
		open = next;
		if (next) return;
		query = '';
		activeIndex = 0;
		path = undefined;
	};

	const select = (entry: SwitcherItem, target: 'self' | 'blank'): void => {
		if (entry.kind === 'cookbook') return drillInto(entry);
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
		const scoped = scope[0]?.cookbook;
		if (scoped !== undefined && query.trim() !== '') {
			switcher.ensurePosts(scoped);
			switcher.ensureGlossary(scoped);
		}
	});

	$effect(() => {
		const target = activeItem?.cookbook;
		const kind = activeItem?.kind;
		if (target === undefined) return;
		const timer = setTimeout(() => {
			switcher.ensureShard(target);
			if (kind === 'glossary' || kind === 'term') switcher.ensureGlossary(target);
		}, PREVIEW_DELAY_MS);
		return () => clearTimeout(timer);
	});
</script>

<CommandPalette
	bind:open={() => open, setOpen}
	bind:query
	bind:activeIndex
	label="Go to"
	placeholder={scope.length === 0 ? 'Search cookbooks' : 'Search guides and clips'}
	items={results.items}
	keyOf={(entry) => entry.key}
	hrefOf={(entry) => entry.href}
	onselect={select}
	{status}
	heading={results.heading}
	sectionOf={query.trim() === '' ? undefined : sectionOf}
	hint={HINT}
	crumbs={crumbsOf(scope)}
	oncrumb={(index) => setPath(scopeAtCrumb(scope, index))}
	drillable={isDrillable}
	ondrill={drillInto}
	onascend={() => setPath(scope.slice(0, -1))}
>
	{#snippet item(entry)}
		<SwitcherOption item={entry} {query} scopeHref={scope[scope.length - 1]?.href} {pageCounts} />
	{/snippet}
	{#snippet preview(entry)}
		{@const Preview = previewByKind[entry.kind]}
		<Preview item={entry} {data} />
	{/snippet}
	{#snippet trailing()}
		{#if postsPending}
			<p class="px-4 pb-2 text-xs text-fg-muted">Searching posts…</p>
		{/if}
	{/snippet}
	{#snippet empty()}
		<p class="px-4 py-3 text-sm text-fg-muted">
			{#if switcher.status === 'loading'}
				Loading…
			{:else if switcher.status === 'error'}
				The index could not be loaded.
			{:else if !postsPending}
				No results for "{query}".
			{/if}
		</p>
	{/snippet}
</CommandPalette>
