<script lang="ts">
	import type { PostMedia } from '$lib/types/switcher';

	const MEDIA_DELAY_MS = 150;

	const { media, itemKey }: { media: PostMedia; itemKey: string } = $props();

	let readyKey = $state<string>();
	let failedKey = $state<string>();

	const ready = $derived(readyKey === itemKey);
	const failed = $derived(failedKey === itemKey);

	$effect(() => {
		const key = itemKey;
		const timer = setTimeout(() => (readyKey = key), MEDIA_DELAY_MS);
		return () => clearTimeout(timer);
	});
</script>

<div
	class="flex aspect-video w-full items-center justify-center overflow-hidden rounded-md bg-surface text-xs text-fg-muted"
>
	{#if failed}
		<span>Media unavailable</span>
	{:else if ready && media.kind === 'image'}
		<img
			src={media.url}
			alt=""
			referrerpolicy="no-referrer"
			decoding="async"
			class="size-full object-cover"
			onerror={() => (failedKey = itemKey)}
		/>
	{:else if ready}
		<video
			src={media.url}
			autoplay
			muted
			loop
			playsinline
			preload="metadata"
			class="size-full object-cover"
			onerror={() => (failedKey = itemKey)}
		></video>
	{/if}
</div>
