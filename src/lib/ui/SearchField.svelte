<script lang="ts">
	import Icon from './Icon.svelte';
	import type { SearchFieldProps } from './types';

	let {
		value = $bindable(''),
		label,
		placeholder,
		onkeydown,
		class: className
	}: SearchFieldProps = $props();
</script>

<label class={['relative flex items-center', className]}>
	<span class="sr-only">{label}</span>
	<Icon name="search" class="pointer-events-none absolute left-3 text-fg-muted" />
	<input
		type="search"
		name="q"
		bind:value
		{placeholder}
		{onkeydown}
		autocomplete="off"
		class="w-full rounded-md border border-border bg-surface-raised py-2 pr-3 pl-9 text-fg outline-offset-2 placeholder:text-fg-muted focus-visible:outline-2 focus-visible:outline-accent"
	/>
</label>
