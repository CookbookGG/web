<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { swipe } from '$lib/actions/swipe';
	import { viewport } from '../responsive/viewport.svelte';
	import type { ShellProps } from '../types';
	import { createDrawer } from './drawer.svelte';
	import { setDrawer } from './drawerContext';
	import { setToolbar } from './toolbarContext';
	import ShellNav from './ShellNav.svelte';

	const { navLabel, nav, toolbar, overlay, children }: ShellProps = $props();

	const drawer = createDrawer();
	setDrawer(drawer);

	setToolbar(() => toolbar);

	afterNavigate(drawer.hide);

	$effect(() => {
		if (viewport.desktop) drawer.hide();
	});

	const swipeDrawer = swipe({
		onSwipeRight: drawer.show,
		onSwipeLeft: drawer.hide,
		enabled: () => !viewport.desktop
	});
</script>

<div class="mobile:overflow-x-clip" {@attach swipeDrawer}>
	<ShellNav label={navLabel} {nav} />
	<div
		data-shell-content
		inert={drawer.open}
		class="relative z-1 min-h-dvh bg-surface p-4 pt-(--header-height) desktop:ms-(--nav-width) desktop:pe-8 desktop:pb-8 desktop:ps-14"
	>
		{@render children()}
	</div>
</div>
{@render overlay?.()}
