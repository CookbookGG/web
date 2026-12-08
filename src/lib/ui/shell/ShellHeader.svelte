<script lang="ts">
	import type { ShellHeaderProps } from '../types';
	import MenuButton from './MenuButton.svelte';

	const { children }: ShellHeaderProps = $props();
</script>

<div
	class="z-10 mb-4 flex items-center gap-2 bg-surface py-3 desktop:fixed desktop:top-0 desktop:right-0 desktop:left-(--nav-width) desktop:mb-0 desktop:px-4"
>
	<MenuButton />
	<div class="min-w-0 flex-1">
		{@render children?.()}
	</div>
</div>
