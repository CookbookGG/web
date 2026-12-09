<script lang="ts">
	import { avatarTone } from './utils/avatar/avatarTone';
	import { hideBrokenImage } from './utils/dom/hideBrokenImage';
	import type { AvatarProps } from './types';

	const {
		src,
		fallback,
		seed,
		size = 'md',
		variant = 'person',
		class: className
	}: AvatarProps = $props();
	const tone = $derived(
		seed ? [avatarTone(seed), 'text-accent-contrast'] : ['bg-surface-raised', 'text-fg-muted']
	);
	const sizes = { sm: 'size-6 text-xs', md: 'size-9 text-sm' };
</script>

<span
	class={[
		'group relative inline-flex shrink-0 items-center justify-center overflow-hidden font-medium has-[img:not([hidden])]:bg-transparent',
		variant === 'icon' ? 'rounded-sm' : 'rounded-full',
		tone,
		sizes[size],
		className
	]}
>
	<span aria-hidden="true" class="group-has-[img:not([hidden])]:invisible">{fallback}</span>
	{#if src}
		<img
			{src}
			alt=""
			loading="lazy"
			decoding="async"
			class={['absolute inset-0 size-full', variant === 'icon' ? 'object-contain' : 'object-cover']}
			{@attach hideBrokenImage}
		/>
	{/if}
</span>
