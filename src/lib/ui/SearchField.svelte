<script lang="ts">
	import Icon from './Icon.svelte';
	import type { SearchFieldProps } from './types';

	let {
		value = $bindable(''),
		label,
		placeholder,
		onkeydown,
		onclear,
		clearLabel = 'Clear search',
		class: className
	}: SearchFieldProps = $props();

	let input = $state<HTMLInputElement>();

	const clear = (): void => {
		value = '';
		onclear?.();
		input?.focus();
	};
</script>

<label class={['relative flex items-center', className]}>
	<span class="sr-only">{label}</span>
	<Icon name="search" class="pointer-events-none absolute left-3 text-fg-muted" />
	<input
		bind:this={input}
		type="search"
		name="q"
		bind:value
		{placeholder}
		{onkeydown}
		autocomplete="off"
		class="w-full appearance-none rounded-full border border-border bg-surface-raised py-2 pr-10 pl-9 text-fg outline-none placeholder:text-fg-muted focus-visible:border-accent focus-visible:shadow-[inset_0_0_0_1px_var(--color-accent)] [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-cancel-button]:appearance-none"
	/>
	{#if value !== ''}
		<button
			type="button"
			aria-label={clearLabel}
			onclick={clear}
			class="absolute right-1 inline-flex size-8 items-center justify-center rounded-full text-fg-muted outline-offset-0 hover:text-fg focus-visible:outline-2 focus-visible:outline-accent"
		>
			<Icon name="close" />
		</button>
	{/if}
</label>
