<script lang="ts">
	import type { Component } from 'svelte';
	import { getHotkeys } from '$lib/hotkeys';
	import { loadQuickSwitcher } from './utils/lazy/loadQuickSwitcher';

	type QuickSwitcherProps = {
		open: boolean;
		cookbook?: string;
		onopen?: () => void;
	};

	const { cookbook, onopen }: { cookbook?: string; onopen?: () => void } = $props();

	const hotkeys = getHotkeys();

	let open = $state(false);
	let QuickSwitcher = $state.raw<Component<QuickSwitcherProps>>();

	const openSwitcher = (): boolean => {
		open = true;
		void loadQuickSwitcher().then((module) => (QuickSwitcher = module.default));
		return true;
	};

	$effect(() => hotkeys.register('switcher.open', openSwitcher));
</script>

{#if QuickSwitcher}
	<QuickSwitcher bind:open {cookbook} {onopen} />
{/if}
