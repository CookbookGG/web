import type { SwitcherItem } from '../../types';

export const resolveRecent = (
	recent: readonly string[],
	items: readonly SwitcherItem[],
	currentHref: string
): SwitcherItem[] =>
	recent
		.filter((href) => href !== currentHref)
		.flatMap((href) => items.filter((item) => item.href === href));
