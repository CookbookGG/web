import type { SwitcherItem } from '../../types';

export const isDirectChild = (item: SwitcherItem, scopeHref: string | undefined): boolean =>
	scopeHref !== undefined && item.href.slice(0, item.href.lastIndexOf('/')) === scopeHref;
