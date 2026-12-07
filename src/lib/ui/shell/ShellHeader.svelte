<script lang="ts">
	import type { ShellHeaderProps } from '../types';

	const { children }: ShellHeaderProps = $props();
</script>

<div
	class="z-10 mb-4 bg-surface py-3 desktop:fixed desktop:top-0 desktop:right-0 desktop:left-(--nav-width) desktop:mb-0 desktop:px-4"
>
	{@render children()}
</div>
