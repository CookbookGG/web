<script lang="ts">
	import { Icon } from '$lib/ui';
	import { brandOf } from './utils/brand/brandOf';
	import { maskStyle } from './utils/brand/maskStyle';

	const { host }: { host: string } = $props();
	const brand = $derived(brandOf(host));
</script>

{#if brand}
	<span aria-hidden="true" class="size-5 shrink-0 bg-current" style={maskStyle(brand)}></span>
{:else}
	<Icon name="resources" class="size-5" />
{/if}
