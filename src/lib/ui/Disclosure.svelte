<script lang="ts">
	import type { DisclosureProps } from './types';

	const { open = false, summary, children }: DisclosureProps = $props();
</script>

<details {open} class="group">
	<summary
		class="cursor-pointer list-none rounded-md px-3 py-1.5 font-medium hover:bg-surface-raised"
	>
		{@render summary()}
	</summary>
	{@render children()}
</details>
