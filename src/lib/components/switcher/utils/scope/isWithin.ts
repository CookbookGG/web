import type { SwitcherItem } from '../../types';

const ANCHOR_MARK = '#';

const startsBelow = (href: string, scopeHref: string): boolean =>
	[`${scopeHref}/`, `${scopeHref}${ANCHOR_MARK}`].some((prefix) => href.startsWith(prefix));

export const isWithin = (item: SwitcherItem, scopeHref: string | undefined): boolean =>
	scopeHref === undefined || startsBelow(item.href, scopeHref);
