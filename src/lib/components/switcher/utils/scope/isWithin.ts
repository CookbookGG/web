import type { SwitcherItem } from '../../types';

export const isWithin = (item: SwitcherItem, scopeHref: string | undefined): boolean =>
	scopeHref === undefined || item.href.startsWith(`${scopeHref}/`);
