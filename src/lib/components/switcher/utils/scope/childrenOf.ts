import type { SwitcherItem } from '../../types';
import { depthOf } from './depthOf';
import { isWithin } from './isWithin';

export const childrenOf = (
	items: readonly SwitcherItem[],
	scopeItem: SwitcherItem | undefined
): SwitcherItem[] =>
	items.filter(
		(item) =>
			item.kind !== 'post' &&
			item.kind !== 'term' &&
			isWithin(item, scopeItem?.href) &&
			depthOf(item) === depthOf(scopeItem) + 1
	);
