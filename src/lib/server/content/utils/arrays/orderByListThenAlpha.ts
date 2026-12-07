import { sortBy } from './sortBy';

const rankIn =
	<T>(keyOf: (item: T) => string, ordered: readonly string[]) =>
	(item: T): number => {
		const index = ordered.indexOf(keyOf(item));
		return index === -1 ? Number.POSITIVE_INFINITY : index;
	};

const byRank =
	<T>(rankOf: (item: T) => number) =>
	(a: T, b: T): number => {
		const [rankA, rankB] = [rankOf(a), rankOf(b)];
		return rankA === rankB ? 0 : rankA < rankB ? -1 : 1;
	};

export const orderByListThenAlpha = <T>(
	items: readonly T[],
	keyOf: (item: T) => string,
	ordered: readonly string[],
	labelOf: (item: T) => string
): T[] =>
	sortBy(
		items,
		byRank(rankIn(keyOf, ordered)),
		(a, b) => labelOf(a).localeCompare(labelOf(b))
	);
