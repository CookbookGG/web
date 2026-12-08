<script lang="ts">
	import { getHotkeys } from '$lib/hotkeys';
	import { Button, Icon } from '$lib/ui';

	const hotkeys = getHotkeys();
</script>

<Button
	variant="ghost"
	size="icon"
	label="Search"
	title="Search"
	keyshortcuts="Meta+K Control+K"
	onclick={() => hotkeys.run('switcher.open')}
	class="shrink-0"
>
	<Icon name="switcher" />
</Button>
