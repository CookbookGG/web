import type { SwitcherItem } from '../../types';
import { ancestorHrefs } from '../index/trailOf';

const withPage = (counts: Map<string, number>, item: SwitcherItem): Map<string, number> =>
	new Map([
		...counts,
		...ancestorHrefs(item.href).map((href) => [href, (counts.get(href) ?? 0) + 1] as const)
	]);

export const countPages = (items: readonly SwitcherItem[]): ReadonlyMap<string, number> =>
	items.filter((item) => item.kind === 'page').reduce(withPage, new Map<string, number>());
