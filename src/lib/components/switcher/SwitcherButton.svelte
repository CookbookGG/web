<script lang="ts">
	import { getHotkeys } from '$lib/hotkeys';
	import { Button, Icon, Kbd } from '$lib/ui';
	import { prefetchSwitcher } from './utils/lazy/prefetchSwitcher';

	const hotkeys = getHotkeys();
</script>

<Button
	variant="ghost"
	label="Go to…"
	keyshortcuts="Meta+K Control+K"
	onclick={() => hotkeys.run('switcher.open')}
	onintent={prefetchSwitcher}
	class="shrink-0 mobile:w-9 mobile:px-0"
>
	<Icon name="switcher" />
	<span class="desktop-only">Go to…</span>
	<span class="desktop-only">
		<Kbd apple={['⌘', 'K']} other={['Ctrl', 'K']} />
	</span>
</Button>
