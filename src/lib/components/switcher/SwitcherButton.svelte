<script lang="ts">
	import { getHotkeys } from '$lib/hotkeys';
	import { Button, Icon, Kbd } from '$lib/ui';

	const hotkeys = getHotkeys();
</script>

<Button
	variant="ghost"
	size="icon"
	label="Search"
	title="Search"
	keyshortcuts="Meta+K Control+K"
	onclick={() => hotkeys.run('switcher.open')}
	class="shrink-0 desktop:w-auto desktop:gap-2 desktop:px-2.5"
>
	<Icon name="switcher" />
	<span aria-hidden="true" class="desktop-only">
		<Kbd apple={['⌘K']} other={['Ctrl K']} />
	</span>
</Button>
