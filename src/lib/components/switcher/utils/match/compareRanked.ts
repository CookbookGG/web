import type { SwitcherItem, SwitcherKind } from '../../types';

export type Ranked = { item: SwitcherItem; score: number };

const kindOrder: Readonly<Record<SwitcherKind, number>> = {
	cookbook: 0,
	folder: 1,
	page: 2,
	glossary: 2,
	term: 3,
	post: 4
};

export const compareRanked = (a: Ranked, b: Ranked): number =>
	b.score - a.score ||
	a.item.title.length - b.item.title.length ||
	kindOrder[a.item.kind] - kindOrder[b.item.kind] ||
	a.item.title.localeCompare(b.item.title);
