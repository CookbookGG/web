<script lang="ts">
	import { Button as VendorButton } from '$lib/ui/_vendor/button';
	import type { ButtonProps } from './types';

	const variants = {
		primary: 'default',
		ghost: 'ghost'
	} as const;

	const {
		variant = 'primary',
		size = 'default',
		type = 'button',
		popovertarget,
		controls,
		label,
		title,
		keyshortcuts,
		onclick,
		class: className,
		children
	}: ButtonProps = $props();
</script>

<VendorButton
	variant={variants[variant]}
	{size}
	{type}
	{popovertarget}
	aria-controls={controls}
	{onclick}
	aria-keyshortcuts={keyshortcuts}
	aria-label={label}
	{title}
	class={className}
>
	{@render children()}
</VendorButton>
