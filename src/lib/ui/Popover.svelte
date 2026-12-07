<script lang="ts">
	import { cn } from '$lib/ui/_vendor/utils';
	import type { PopoverProps } from './types';

	const { id, label, closeKey, class: className, children }: PopoverProps = $props();

	let element = $state<HTMLElement>();

	$effect(() => {
		void closeKey;
		element?.hidePopover?.();
	});
</script>

<div
	{id}
	popover="auto"
	aria-label={label}
	bind:this={element}
	class={cn('m-0 h-full overflow-y-auto bg-surface-raised p-0 text-fg', className)}
>
	{@render children()}
</div>
