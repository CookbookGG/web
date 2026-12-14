<script lang="ts">
	import { Icon } from '$lib/ui';
	import { brandOf } from './utils/brand/brandOf';
	import { brandPaths } from './utils/brand/brandPaths';

	const { host }: { host: string } = $props();
	const brand = $derived(brandOf(host));
</script>

{#if brand}
	<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="size-5 shrink-0">
		<path d={brandPaths[brand]} />
	</svg>
{:else}
	<Icon name="resources" class="size-5" />
{/if}
