<script lang="ts">
	import Icon from './Icon.svelte';
	import type { DisclosureProps } from './types';

	let { open = $bindable(false), summary, children }: DisclosureProps = $props();
</script>

<details bind:open class="group">
	<summary
		class="flex cursor-pointer list-none items-center gap-1.5 rounded-md px-2 py-1.5 font-medium outline-offset-2 select-none hover:bg-surface-raised focus-visible:outline-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden"
	>
		<span class="flex min-w-0 flex-1 items-center gap-2">
			{@render summary()}
		</span>
		<Icon name="chevron" class="transition-transform group-open:rotate-90" />
	</summary>
	{@render children()}
</details>
