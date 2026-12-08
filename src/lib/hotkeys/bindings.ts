import { actions, type ActionId } from './actions';
import type { ActionBinding, KeyCombo, Keymap } from './types';
import { parseCombo } from './utils/combo/parseCombo';
import { formatCombo } from './utils/format/formatCombo';

type Caps = ActionBinding['caps'];

const parsedFor = (texts: readonly string[], apple: boolean): KeyCombo[] =>
	texts
		.map((text) => parseCombo(text, apple))
		.filter((combo): combo is KeyCombo => combo !== undefined);

const capsOf = (texts: readonly string[], apple: boolean): string[][] =>
	parsedFor(texts, apple).map((combo) => formatCombo(combo, apple));

export const capsFor = (keymap: Keymap, id: ActionId): Caps => ({
	apple: capsOf(keymap[id], true),
	other: capsOf(keymap[id], false)
});

export const listBindings = (keymap: Keymap): ActionBinding[] =>
	(Object.keys(actions) as ActionId[]).map((id) => ({
		id,
		description: actions[id].description,
		caps: capsFor(keymap, id)
	}));

const ariaKeyName = (key: string): string =>
	key.length === 1 ? key.toUpperCase() : key.charAt(0).toUpperCase() + key.slice(1);

const ariaModifiers = (combo: KeyCombo): string[] =>
	[
		combo.alt && 'Alt',
		combo.ctrl && 'Control',
		combo.meta && 'Meta',
		combo.shift && 'Shift'
	].filter((name): name is string => typeof name === 'string');

const ariaShortcut = (combo: KeyCombo): string =>
	[...ariaModifiers(combo), ariaKeyName(combo.key)].join('+');

export const ariaShortcutsFor = (keymap: Keymap, id: ActionId): string =>
	[
		...new Set([true, false].flatMap((apple) => parsedFor(keymap[id], apple)).map(ariaShortcut))
	].join(' ');
