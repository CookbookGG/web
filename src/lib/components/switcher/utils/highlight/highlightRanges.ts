import { foldText } from '$lib/utils/strings/foldText';
import type { Run } from '../match/matchRuns';

const BOUNDARY = /[\s/-]/;
const SUBSTRING_MIN = 3;

export type Range = Run;

const startsWord = (folded: string, at: number): boolean =>
	at === 0 || BOUNDARY.test(folded[at - 1]);

const wordPrefixAt = (token: string, folded: string, from = 0): number => {
	const at = folded.indexOf(token, from);
	return at === -1 || startsWord(folded, at) ? at : wordPrefixAt(token, folded, at + 1);
};

const rangesOfToken = (token: string, folded: string): readonly Run[] => {
	const at = token.length >= SUBSTRING_MIN ? folded.indexOf(token) : wordPrefixAt(token, folded);
	return at === -1 ? [] : [[at, at + token.length]];
};

const mergeRange = (merged: Run[], range: Run): Run[] => {
	const last = merged[merged.length - 1];
	return last && range[0] <= last[1]
		? [...merged.slice(0, -1), [last[0], Math.max(last[1], range[1])] as const]
		: [...merged, range];
};

export const highlightRanges = (title: string, tokens: readonly string[]): Run[] => {
	const folded = foldText(title);
	return folded.length !== title.length
		? []
		: tokens
				.flatMap((token) => rangesOfToken(token, folded))
				.sort((a, b) => a[0] - b[0])
				.reduce<Run[]>(mergeRange, []);
};
