import { foldText } from '$lib/utils/strings/foldText';

export type Range = readonly [number, number];

const subsequenceRanges = (token: string, folded: string): Range[] =>
	[...token].reduce<{ ranges: Range[]; from: number }>(
		(state, character) => {
			const at = folded.indexOf(character, state.from);
			return at === -1 ? state : { ranges: [...state.ranges, [at, at + 1] as const], from: at + 1 };
		},
		{ ranges: [], from: 0 }
	).ranges;

const rangesOfToken = (token: string, folded: string): Range[] => {
	const at = folded.indexOf(token);
	if (at !== -1) return [[at, at + token.length]];
	return token.length >= 2 ? subsequenceRanges(token, folded) : [];
};

const mergeRange = (merged: Range[], range: Range): Range[] => {
	const last = merged[merged.length - 1];
	return last && range[0] <= last[1]
		? [...merged.slice(0, -1), [last[0], Math.max(last[1], range[1])] as const]
		: [...merged, range];
};

export const highlightRanges = (title: string, tokens: readonly string[]): Range[] => {
	const folded = foldText(title);
	return folded.length !== title.length
		? []
		: tokens
				.flatMap((token) => rangesOfToken(token, folded))
				.sort((a, b) => a[0] - b[0])
				.reduce<Range[]>(mergeRange, []);
};
