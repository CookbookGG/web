<script lang="ts">
	import GlossaryView from '$lib/components/glossary/GlossaryView.svelte';

	const { data } = $props();
</script>

<GlossaryView glossary={data.glossary} crumbs={data.crumbs} title={data.title} />
