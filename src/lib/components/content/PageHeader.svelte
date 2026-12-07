<script lang="ts">
	import type { Crumb } from '$lib/types/content';
	import Breadcrumbs from './Breadcrumbs.svelte';

	const { crumbs }: { crumbs: Crumb[] } = $props();
</script>

<div class="sticky top-0 z-10 mb-4 bg-surface py-2 md:-mt-6 md:-ml-10">
	<Breadcrumbs {crumbs} />
</div>
