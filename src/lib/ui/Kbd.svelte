<script lang="ts">
	import type { KbdProps } from './types';

	const { apple, other, class: className }: KbdProps = $props();

	const base = 'rounded border border-border bg-surface px-1 font-sans text-xs text-fg-muted';
</script>

<kbd class={['apple-only', base, className]}>{apple.join(' ')}</kbd>
<kbd class={['other-only', base, className]}>{other.join(' ')}</kbd>
