<script lang="ts">
	import type { ShellHeaderProps } from '../types';
	import MenuButton from './MenuButton.svelte';
	import { getToolbar } from './toolbarContext';

	const { children }: ShellHeaderProps = $props();

	const toolbar = getToolbar();
</script>

<div
	class="fixed top-0 right-0 left-0 z-10 flex h-(--header-height) items-center gap-2 bg-surface px-4 desktop:left-(--nav-width)"
>
	<MenuButton />
	<div class="min-w-0 flex-1">
		{@render children?.()}
	</div>
	{@render toolbar()?.()}
</div>
