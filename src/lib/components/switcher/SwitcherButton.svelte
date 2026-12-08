<script lang="ts">
	import { getHotkeys } from '$lib/hotkeys';
	import { Button, Icon } from '$lib/ui';

	const hotkeys = getHotkeys();
</script>

<Button
	variant="ghost"
	label="Go to…"
	keyshortcuts="Meta+K Control+K"
	onclick={() => hotkeys.run('switcher.open')}
	class="shrink-0 mobile:w-9 mobile:px-0"
>
	<Icon name="switcher" />
	<span class="desktop-only">Go to…</span>
	<span class="desktop-only text-xs text-fg-muted">
		<kbd class="apple-only">⌘K</kbd><kbd class="other-only">Ctrl K</kbd>
	</span>
</Button>
