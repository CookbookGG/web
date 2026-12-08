import type { KeyCombo } from '../../types';

const namedKeys: Readonly<Record<string, string>> = {
	escape: 'Esc',
	enter: 'Enter',
	space: 'Space',
	tab: 'Tab',
	arrowup: '↑',
	arrowdown: '↓',
	arrowleft: '←',
	arrowright: '→'
};

const keyLabel = (key: string): string => namedKeys[key] ?? key.toUpperCase();

const modifierLabels = (combo: KeyCombo, apple: boolean): string[] =>
	[
		combo.ctrl && (apple ? '⌃' : 'Ctrl'),
		combo.alt && (apple ? '⌥' : 'Alt'),
		combo.shift && (apple ? '⇧' : 'Shift'),
		combo.meta && (apple ? '⌘' : 'Meta')
	].filter((label): label is string => typeof label === 'string');

export const formatCombo = (combo: KeyCombo, apple: boolean): string[] => [
	...modifierLabels(combo, apple),
	keyLabel(combo.key)
];
