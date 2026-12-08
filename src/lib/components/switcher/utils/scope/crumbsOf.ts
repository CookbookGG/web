import type { SwitcherItem } from '../../types';

export type Crumb = { key: string; label: string; fixed: boolean };

export const crumbsOf = (scope: readonly SwitcherItem[]): Crumb[] =>
	scope.map((item) => ({ key: item.key, label: item.title, fixed: item.kind === 'cookbook' }));
