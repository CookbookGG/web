<script lang="ts">
	const { src }: { src: string } = $props();
	let failed = $state(false);
</script>

<div class="aspect-video w-full shrink-0 overflow-hidden rounded-md bg-surface-raised">
	{#if !failed}
		<img
			{src}
			alt=""
			referrerpolicy="no-referrer"
			width="640"
			height="360"
			class="size-full object-cover"
			onerror={() => (failed = true)}
		/>
	{/if}
</div>
