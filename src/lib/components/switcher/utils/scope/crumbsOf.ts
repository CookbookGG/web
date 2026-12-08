import type { SwitcherItem } from '../../types';

export type Crumb = { key: string; label: string };

export const ROOT_LABEL = 'All';

export const crumbsOf = (scope: readonly SwitcherItem[]): Crumb[] => [
	{ key: 'all', label: ROOT_LABEL },
	...scope.map((item) => ({ key: item.key, label: item.title }))
];
