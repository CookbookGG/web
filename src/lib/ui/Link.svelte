<script lang="ts">
	import { cn } from '$lib/ui/_vendor/utils';
	import type { LinkProps } from './types';

	const {
		href,
		variant = 'item',
		current = false,
		pressed,
		label,
		rel,
		onclick,
		class: className,
		children
	}: LinkProps = $props();
	const highlighted = $derived(current || pressed === true);
	const variants = {
		item: 'rounded-md',
		text: 'underline-offset-4 hover:underline',
		chip: 'rounded-full border border-border px-2.5 py-0.5 text-sm'
	};
	const defaultSpacing = {
		item: 'block px-3 py-1.5',
		text: 'block px-3 py-1.5',
		chip: 'inline-block'
	};
	const states = {
		item: {
			current: 'bg-accent text-accent-contrast hover:bg-accent hover:text-accent-contrast',
			idle: 'text-fg-muted hover:bg-surface-raised hover:text-fg'
		},
		text: { current: 'text-fg', idle: 'text-fg-muted hover:text-fg' },
		chip: {
			current: 'bg-accent text-accent-contrast border-accent',
			idle: 'bg-surface-raised text-fg-muted hover:text-fg hover:border-accent'
		}
	};
</script>

<a
	{href}
	{rel}
	aria-label={label}
	title={label}
	aria-current={current ? 'page' : pressed ? 'true' : undefined}
	{onclick}
	class={cn(
		'outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent',
		variants[variant],
		className ?? defaultSpacing[variant],
		highlighted ? states[variant].current : states[variant].idle
	)}
>
	{@render children()}
</a>
