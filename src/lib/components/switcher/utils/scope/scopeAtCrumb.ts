import type { SwitcherItem } from '../../types';

export const scopeAtCrumb = (scope: readonly SwitcherItem[], index: number): SwitcherItem[] =>
	scope.slice(0, index + 1);
