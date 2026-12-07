<script lang="ts">
	import { cn } from '$lib/ui/_vendor/utils';
	import type { LinkProps } from './types';

	const {
		href,
		variant = 'item',
		current = false,
		label,
		class: className,
		children
	}: LinkProps = $props();
	const variants = {
		item: 'rounded-md',
		text: 'underline-offset-4 hover:underline'
	};
	const states = {
		item: {
			current: 'bg-accent text-accent-contrast hover:bg-accent hover:text-accent-contrast',
			idle: 'text-fg-muted hover:bg-surface-raised hover:text-fg'
		},
		text: { current: 'text-fg', idle: 'text-fg-muted hover:text-fg' }
	};
</script>

<a
	{href}
	aria-label={label}
	title={label}
	aria-current={current ? 'page' : undefined}
	class={cn(
		'outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent',
		variants[variant],
		className ?? 'block px-3 py-1.5',
		current ? states[variant].current : states[variant].idle
	)}
>
	{@render children()}
</a>
