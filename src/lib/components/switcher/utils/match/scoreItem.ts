import type { SwitcherItem } from '../../types';
import { scorePostToken } from './scorePostToken';
import { scoreToken, scoreTokenLoose } from './scoreToken';

export type Scorer = (token: string, text: string) => number | undefined;

const TRAIL_WEIGHT = 0.5;

const tokenScore = (token: string, item: SwitcherItem, scorer: Scorer): number | undefined => {
	if (item.kind === 'post') return scorePostToken(token, item, scorer);
	const title = scorer(token, item.folded.title);
	const trail = scorer(token, item.folded.trail);
	return title === undefined && trail === undefined
		? undefined
		: Math.max(title ?? 0, (trail ?? 0) * TRAIL_WEIGHT);
};

export const scoreItem = (
	item: SwitcherItem,
	tokens: readonly string[],
	loose: boolean
): number | undefined => {
	const scorer = loose ? scoreTokenLoose : scoreToken;
	const scores = tokens.map((token) => tokenScore(token, item, scorer));
	return scores.some((score) => score === undefined)
		? undefined
		: scores.reduce<number>((sum, score) => sum + (score ?? 0), 0);
};
