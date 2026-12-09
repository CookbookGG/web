<script lang="ts">
	const { html }: { html: string } = $props();
</script>

<svelte:head>
	{@html html}
</svelte:head>
