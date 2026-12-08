import type { KeyCombo } from '../../types';

type Modifier = 'alt' | 'ctrl' | 'meta' | 'shift';

const modifierAliases: Readonly<Record<string, Modifier>> = {
	alt: 'alt',
	option: 'alt',
	opt: 'alt',
	ctrl: 'ctrl',
	control: 'ctrl',
	meta: 'meta',
	cmd: 'meta',
	command: 'meta',
	shift: 'shift'
};

const keyAliases: Readonly<Record<string, string>> = { esc: 'escape', plus: '+' };

const modifierOf = (part: string, apple: boolean): Modifier | undefined =>
	part === 'mod' ? (apple ? 'meta' : 'ctrl') : modifierAliases[part];

const hasDuplicates = (items: readonly string[]): boolean => new Set(items).size !== items.length;

export const parseCombo = (text: string, apple: boolean): KeyCombo | undefined => {
	const parts = text
		.toLowerCase()
		.split('+')
		.map((part) => part.trim());
	const rawKey = parts[parts.length - 1];
	const key = keyAliases[rawKey] ?? rawKey;
	const modifiers = parts.slice(0, -1).map((part) => modifierOf(part, apple));
	const valid =
		key !== '' &&
		modifierOf(key, apple) === undefined &&
		!modifiers.includes(undefined) &&
		!hasDuplicates(modifiers as Modifier[]);
	return valid
		? {
				key,
				alt: modifiers.includes('alt'),
				ctrl: modifiers.includes('ctrl'),
				meta: modifiers.includes('meta'),
				shift: modifiers.includes('shift')
			}
		: undefined;
};
