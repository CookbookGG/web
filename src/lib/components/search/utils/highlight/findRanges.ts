export type Range = { start: number; end: number };

const occurrencesOf = (folded: string, term: string): Range[] =>
	term === ''
		? []
		: Array.from(
				folded.matchAll(new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')),
				(m) => ({
					start: m.index,
					end: m.index + term.length
				})
			);

const mergeInto = (merged: Range[], range: Range): Range[] => {
	const last = merged[merged.length - 1];
	return last && range.start <= last.end
		? [...merged.slice(0, -1), { start: last.start, end: Math.max(last.end, range.end) }]
		: [...merged, range];
};

export const findRanges = (folded: string, terms: readonly string[]): Range[] =>
	terms
		.flatMap((term) => occurrencesOf(folded, term))
		.sort((a, b) => a.start - b.start)
		.reduce(mergeInto, []);
