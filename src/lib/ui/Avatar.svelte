<script lang="ts">
	import { hideBrokenImage } from './utils/dom/hideBrokenImage';
	import type { AvatarProps } from './types';

	const { src, fallback, size = 'md', class: className }: AvatarProps = $props();
	const sizes = { sm: 'size-6 text-xs', md: 'size-9 text-sm' };
</script>

<span
	class={[
		'relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-raised font-medium text-fg-muted',
		sizes[size],
		className
	]}
>
	<span aria-hidden="true">{fallback}</span>
	{#if src}
		<img
			{src}
			alt=""
			loading="lazy"
			decoding="async"
			class="absolute inset-0 size-full object-cover"
			{@attach hideBrokenImage}
		/>
	{/if}
</span>
