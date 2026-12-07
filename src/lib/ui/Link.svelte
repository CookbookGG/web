<script lang="ts">
	import { cn } from '$lib/ui/_vendor/utils';
	import type { LinkProps } from './types';

	const { href, current = false, label, class: className, children }: LinkProps = $props();
</script>

<a
	{href}
	aria-label={label}
	title={label}
	aria-current={current ? 'page' : undefined}
	class={cn(
		'rounded-md outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent',
		className ?? 'block px-3 py-1.5',
		current
			? 'bg-accent text-accent-contrast hover:bg-accent hover:text-accent-contrast'
			: 'text-fg-muted hover:bg-surface-raised hover:text-fg'
	)}
>
	{@render children()}
</a>
