import type { SwitcherItem } from '../../types';

const SUGGESTION_LIMIT = 8;

const isTopLevel = (item: SwitcherItem): boolean =>
	item.kind === 'cookbook' || item.trail.length === 1;

export const suggestionsFor = (items: readonly SwitcherItem[], cookbook: string): SwitcherItem[] =>
	items.filter((item) => item.cookbook === cookbook && isTopLevel(item)).slice(0, SUGGESTION_LIMIT);
