import type { Keymap } from '$lib/hotkeys';
import type { SwitcherHint } from './types';

export const loadHint = async (keymap: Keymap): Promise<SwitcherHint | undefined> => {
	const { ariaShortcutsFor, capsFor } = await import('$lib/hotkeys/bindings');
	const caps = capsFor(keymap, 'switcher.open');
	return caps.apple[0] && caps.other[0]
		? {
				apple: caps.apple[0],
				other: caps.other[0],
				shortcuts: ariaShortcutsFor(keymap, 'switcher.open')
			}
		: undefined;
};
