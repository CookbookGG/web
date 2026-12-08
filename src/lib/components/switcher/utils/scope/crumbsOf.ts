import type { SwitcherItem } from '../../types';

export type Crumb = { key: string; label: string };

export const crumbsOf = (scope: readonly SwitcherItem[]): Crumb[] =>
	scope.map((item) => ({ key: item.key, label: item.title }));
