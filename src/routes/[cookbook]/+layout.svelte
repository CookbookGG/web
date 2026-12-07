<script lang="ts">
	import Sidebar from '$lib/components/layout/Sidebar.svelte';

	const { children, data } = $props();
</script>

<Sidebar nav={data.nav} cookbooks={data.cookbooks} />
<div class="min-h-screen p-4 md:ml-(--sidebar-width) md:p-8">
	{@render children()}
</div>
