<script lang="ts">
	import type { Component } from 'svelte';
	import { page } from '$app/state';
	import { getHotkeys } from '$lib/hotkeys';
	import { safeLocalStorage } from '$lib/utils/storage/safeLocalStorage';
	import { loadQuickSwitcher } from './utils/lazy/loadQuickSwitcher';

	type QuickSwitcherProps = {
		open: boolean;
		cookbook: string;
	};

	const { cookbook }: { cookbook: string } = $props();

	const hotkeys = getHotkeys();

	let open = $state(false);
	let QuickSwitcher = $state.raw<Component<QuickSwitcherProps>>();

	const openSwitcher = (): boolean => {
		open = true;
		void loadQuickSwitcher().then((module) => (QuickSwitcher = module.default));
		return true;
	};

	$effect(() => {
		const pathname = page.url.pathname;
		void import('./utils/recent/recordVisit').then((module) =>
			module.recordVisit(safeLocalStorage(), pathname)
		);
	});

	$effect(() => hotkeys.register('switcher.open', openSwitcher));
</script>

{#if QuickSwitcher}
	<QuickSwitcher bind:open {cookbook} />
{/if}
