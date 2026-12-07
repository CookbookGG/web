<script lang="ts">
	import { cn } from '$lib/ui/_vendor/utils';
	import type { LinkProps } from './types';

	const { href, current = false, class: className, children }: LinkProps = $props();
</script>

<a
	{href}
	aria-current={current ? 'page' : undefined}
	class={cn(
		'block rounded-md px-3 py-1.5 text-fg-muted hover:bg-surface-raised hover:text-fg',
		current && 'bg-accent text-accent-contrast hover:bg-accent hover:text-accent-contrast',
		className
	)}
>
	{@render children()}
</a>
