import type { Node } from '$lib/types/content';

export type Ranked = { node: Node; order?: number };

const rankIn = (listed: readonly string[], { node }: Ranked): number => {
	const index = listed.indexOf(node.slug);
	return index === -1 ? Number.POSITIVE_INFINITY : index;
};

const orderOf = ({ order }: Ranked): number => order ?? Number.POSITIVE_INFINITY;

const kindRank = ({ node }: Ranked): number => (node.kind === 'folder' ? 0 : 1);

const compareNumbers = (a: number, b: number): number => (a === b ? 0 : a < b ? -1 : 1);

export const compareRanked =
	(listed: readonly string[]) =>
	(a: Ranked, b: Ranked): number =>
		compareNumbers(rankIn(listed, a), rankIn(listed, b)) ||
		compareNumbers(orderOf(a), orderOf(b)) ||
		compareNumbers(kindRank(a), kindRank(b)) ||
		a.node.title.localeCompare(b.node.title);
