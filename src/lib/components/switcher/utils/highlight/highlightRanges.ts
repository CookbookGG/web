import { foldText } from '$lib/utils/strings/foldText';
import { matchRuns, type Run } from '../match/matchRuns';

export type Range = Run;

const rangesOfToken = (token: string, folded: string): readonly Run[] => {
	const at = folded.indexOf(token);
	return at !== -1 ? [[at, at + token.length]] : (matchRuns(token, folded) ?? []);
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
				.filter((token) => token.length >= 2 || folded.includes(token))
				.flatMap((token) => rangesOfToken(token, folded))
				.sort((a, b) => a[0] - b[0])
				.reduce<Run[]>(mergeRange, []);
};
