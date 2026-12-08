<script lang="ts">
	import type { KbdProps } from './types';

	const { apple, other, class: className }: KbdProps = $props();

	const groups = $derived([
		{ keys: apple, platform: 'apple-only' },
		{ keys: other, platform: 'other-only' }
	]);
</script>

{#each groups as group (group.platform)}
	<span class={[group.platform, 'inline-flex items-center gap-0.5']}>
		{#each group.keys as key, index (index)}
			<kbd
				class={[
					'rounded border border-border bg-surface px-1 font-sans text-xs text-fg-muted',
					className
				]}>{key}</kbd
			>
		{/each}
	</span>
{/each}
