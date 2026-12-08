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
	import { applyQuerySyntax } from './utils/scope/applyQuerySyntax';
	import { crumbsOf } from './utils/scope/crumbsOf';
	import { isDrillable } from './utils/scope/isDrillable';
	import { scopeAtCrumb } from './utils/scope/scopeAtCrumb';
	import { scopeFor } from './utils/scope/scopeFor';
	import { goToHref, openInNewTab } from './utils/navigate/goToHref';
	import { listResults } from './utils/results/listResults';
	import { statusText } from './utils/results/statusText';

	const PREVIEW_DELAY_MS = 120;
	const HINT =
		'Arrow keys or Tab to move, Right arrow or a slash to enter a folder, Left arrow or Backspace to go up, Enter to open, Ctrl or Cmd+Enter for a new tab, Escape to close';

	let { open = $bindable(false), cookbook }: { open?: boolean; cookbook: string } = $props();

	const drawer = getDrawer();
	const currentHref = $derived(page.url.pathname);
	const switcher = createSwitcher(guidesProvider);

	let query = $state('');
	let activeIndex = $state(0);
	let scope = $state.raw<SwitcherItem[]>([]);

	const recent = $derived(open ? readRecent(safeLocalStorage()) : []);
	const allItems = $derived([...switcher.items, ...switcher.posts]);
	const results = $derived(
		listResults({ query, items: allItems, recent, cookbook, currentHref, scope })
	);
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

	const setScope = (next: SwitcherItem[]): void => {
		scope = next;
		activeIndex = 0;
	};

	const rankFor = (text: string, within: SwitcherItem[]): readonly SwitcherItem[] =>
		listResults({ query: text, items: allItems, recent, cookbook, currentHref, scope: within })
			.items;

	const setQuery = (next: string): void => {
		const applied = applyQuerySyntax({ query: next, scope, items: allItems, rank: rankFor });
		query = applied.query;
		if (applied.scope !== scope) setScope(applied.scope);
	};

	const drillInto = (entry: SwitcherItem): void => {
		query = '';
		setScope(scopeFor(allItems, entry));
	};

	const setOpen = (next: boolean): void => {
		open = next;
		if (next) return;
		query = '';
		activeIndex = 0;
		scope = [];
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
		switcher.start(cookbook);
		switcher.ensureShard(cookbook);
	});

	$effect(() => {
		if (query.trim() !== '') switcher.ensurePosts(cookbook);
		const scoped = scope[0]?.cookbook;
		if (scoped !== undefined) switcher.ensurePosts(scoped);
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
	bind:query={() => query, setQuery}
	bind:activeIndex
	label="Go to"
	placeholder="Search cookbooks and guides"
	items={results.items}
	keyOf={(entry) => entry.key}
	hrefOf={(entry) => entry.href}
	onselect={select}
	{status}
	heading={results.heading}
	hint={HINT}
	crumbs={crumbsOf(scope)}
	oncrumb={(index) => setScope(scopeAtCrumb(scope, index))}
	drillable={isDrillable}
	ondrill={drillInto}
	onascend={() => setScope(scope.slice(0, -1))}
>
	{#snippet item(entry)}
		<SwitcherOption item={entry} {query} />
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
				No results for "{query}". Type @cookbook to search one cookbook.
			{/if}
		</p>
	{/snippet}
</CommandPalette>
