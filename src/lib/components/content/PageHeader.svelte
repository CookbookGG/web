<script lang="ts">
	import { ShellHeader } from '$lib/ui';
	import type { Crumb } from '$lib/types/content';
	import Breadcrumbs from './Breadcrumbs.svelte';

	const { crumbs }: { crumbs: Crumb[] } = $props();
</script>

<ShellHeader>
	<Breadcrumbs {crumbs} />
</ShellHeader>
