<script lang="ts">
	import Icon from './Icon.svelte';
	import type { DisclosureProps } from './types';

	let {
		open = $bindable(false),
		expandAt,
		chevron = true,
		chevronInline = false,
		summaryClass,
		class: className,
		summary,
		children
	}: DisclosureProps = $props();
</script>

<details bind:open data-expand-at={expandAt} class={['group', className]}>
	<summary
		class={[
			'flex cursor-pointer list-none items-center gap-1.5 outline-offset-2 select-none focus-visible:outline-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden',
			summaryClass ?? 'rounded-md px-2 py-1.5 font-medium hover:bg-surface-raised'
		]}
	>
		<span class={['flex min-w-0 items-center gap-2', !chevronInline && 'flex-1']}>
			{@render summary()}
		</span>
		{#if chevron}
			<span data-disclosure-chevron class="contents">
				<Icon name="chevron" class="transition-transform group-open:rotate-90" />
			</span>
		{/if}
	</summary>
	{@render children()}
</details>
