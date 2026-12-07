<script lang="ts">
	import ClipsView from '$lib/components/posts/ClipsView.svelte';

	const { data } = $props();
</script>

<ClipsView {...data.clips} />
