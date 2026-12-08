<script lang="ts">
	import { getHotkeys } from '$lib/hotkeys';
	import { Button, Icon, Kbd } from '$lib/ui';
	import { defaultHint } from './utils/hint/defaultHint';
	import { loadHint } from './utils/hint/loadHint';
	import { prefetchSwitcher } from './utils/lazy/prefetchSwitcher';

	const hotkeys = getHotkeys();

	let hint = $state.raw(defaultHint);

	$effect(() => {
		void loadHint(hotkeys.keymap()).then((loaded) => {
			if (loaded) hint = loaded;
		});
	});
</script>

<Button
	variant="ghost"
	label="Go to…"
	keyshortcuts={hint.shortcuts}
	onclick={() => hotkeys.run('switcher.open')}
	onintent={prefetchSwitcher}
	class="shrink-0 mobile:w-9 mobile:px-0"
>
	<Icon name="switcher" />
	<span class="desktop-only">Go to…</span>
	<span class="desktop-only">
		<Kbd apple={hint.apple} other={hint.other} />
	</span>
</Button>
