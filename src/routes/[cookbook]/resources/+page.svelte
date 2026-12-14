<script lang="ts">
	import ResourcesView from '$lib/components/resources/ResourcesView.svelte';

	const { data } = $props();
</script>

<ResourcesView resources={data.resources} crumbs={data.crumbs} title={data.title} />
