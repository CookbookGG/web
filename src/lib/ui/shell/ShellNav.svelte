<script lang="ts">
	import type { Snippet } from 'svelte';
	import { drawerId } from './drawerId';
	import { getDrawer } from './drawerContext';

	const { label, nav }: { label: string; nav: Snippet } = $props();

	const drawer = getDrawer();
</script>

<div
	id={drawerId}
	popover="auto"
	role="group"
	data-shell-nav
	aria-label={label}
	{@attach (element) => drawer.register(element)}
>
	{@render nav()}
</div>
