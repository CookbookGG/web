<script lang="ts">
	import { iconPaths } from './icons';
	import type { IconProps } from './types';

	const { name, class: className }: IconProps = $props();
</script>

<svg
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
	class={['size-4 shrink-0', className]}
>
	{#each iconPaths[name] as d (d)}
		<path {d} />
	{/each}
</svg>
