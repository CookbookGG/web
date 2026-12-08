<script lang="ts">
	import type { Component } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { getHotkeys } from '$lib/hotkeys';
	import { getDrawer } from '$lib/ui';
	import { safeLocalStorage } from '$lib/utils/storage/safeLocalStorage';
	import { loadQuickSwitcher } from './utils/lazy/loadQuickSwitcher';
	import { prefetchSwitcher } from './utils/lazy/prefetchSwitcher';
	import { readRecent } from './utils/recent/readRecent';
	import { withVisit } from './utils/recent/withVisit';
	import { writeRecent } from './utils/recent/writeRecent';

	type QuickSwitcherProps = {
		open: boolean;
		cookbook: string;
		recent: readonly string[];
		currentHref: string;
	};

	const { cookbook }: { cookbook: string } = $props();

	const hotkeys = getHotkeys();
	const drawer = getDrawer();

	let open = $state(false);
	let recent = $state.raw<readonly string[]>(readRecent(safeLocalStorage()));
	let QuickSwitcher = $state.raw<Component<QuickSwitcherProps>>();

	const openSwitcher = (): boolean => {
		drawer.hide();
		prefetchSwitcher();
		open = true;
		void loadQuickSwitcher().then((module) => (QuickSwitcher = module.default));
		return true;
	};

	const recordVisit = (pathname: string): void => {
		recent = withVisit(recent, pathname);
		writeRecent(safeLocalStorage(), recent);
	};

	afterNavigate(({ to }) => {
		if (to) recordVisit(to.url.pathname);
	});

	$effect(() => hotkeys.register('switcher.open', openSwitcher));
</script>

{#if QuickSwitcher}
	<QuickSwitcher bind:open {cookbook} {recent} currentHref={page.url.pathname} />
{/if}
