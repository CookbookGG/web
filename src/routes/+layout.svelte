<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/logo.svg';
	import { createHotkeys, setHotkeys } from '$lib/hotkeys';
	import { blurTypingField } from '$lib/hotkeys/utils/dom/blurTypingField';

	const { children } = $props();

	const hotkeys = createHotkeys();
	setHotkeys(hotkeys);

	$effect(() => hotkeys.register('field.blur', blurTypingField));
	$effect(() => hotkeys.preload());
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<svelte:window onkeydown={hotkeys.handle} />

{@render children()}
