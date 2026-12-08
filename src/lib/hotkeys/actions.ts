import type { ActionDefinition } from './types';

export const actions = {
	'search.focus': { description: 'Focus search', defaults: ['/'], fallback: 'switcher.open' },
	'field.blur': {
		description: 'Leave the focused field',
		defaults: ['Escape'],
		allowInInput: true,
		preventDefault: false
	},
	'switcher.open': {
		description: 'Open the quick switcher',
		defaults: ['mod+k'],
		allowInInput: true
	}
} as const satisfies Record<string, ActionDefinition>;

export type ActionId = keyof typeof actions;
