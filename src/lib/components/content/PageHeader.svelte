<script lang="ts">
	import type { Crumb } from '$lib/types/content';
	import Breadcrumbs from './Breadcrumbs.svelte';

	const { crumbs }: { crumbs: Crumb[] } = $props();
</script>

<div
	class="z-10 mb-4 bg-surface py-3 md:fixed md:top-0 md:right-0 md:left-(--nav-width) md:mb-0 md:px-4"
>
	<Breadcrumbs {crumbs} />
</div>
