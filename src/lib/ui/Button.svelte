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
		keyshortcuts,
		onclick,
		onintent,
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
	onpointerenter={onintent}
	onfocus={onintent}
	aria-keyshortcuts={keyshortcuts}
	aria-label={label}
	class={className}
>
	{@render children()}
</VendorButton>
