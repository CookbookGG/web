<script lang="ts">
	import { getDrawer } from '$lib/ui';
	import SwitcherHost from './SwitcherHost.svelte';

	const { cookbook }: { cookbook: string } = $props();

	const drawer = getDrawer();
</script>

<SwitcherHost {cookbook} onopen={drawer.hide} />
