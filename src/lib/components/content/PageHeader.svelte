<script lang="ts">
	import type { Crumb } from '$lib/types/content';
	import Breadcrumbs from './Breadcrumbs.svelte';

	const { crumbs }: { crumbs: Crumb[] } = $props();
</script>

<div class="mb-6 md:-mt-4 md:-ml-10">
	<Breadcrumbs {crumbs} />
</div>
