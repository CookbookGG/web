import type { SwitcherItem } from '../../types';
import { scoreToken } from './scoreToken';

const TRAIL_WEIGHT = 0.5;

const tokenScore = (token: string, item: SwitcherItem): number | undefined => {
	const title = scoreToken(token, item.folded.title);
	const trail = scoreToken(token, item.folded.trail);
	return title === undefined && trail === undefined
		? undefined
		: Math.max(title ?? 0, (trail ?? 0) * TRAIL_WEIGHT);
};

export const scoreItem = (item: SwitcherItem, tokens: readonly string[]): number | undefined => {
	const scores = tokens.map((token) => tokenScore(token, item));
	return scores.some((score) => score === undefined)
		? undefined
		: scores.reduce<number>((sum, score) => sum + (score ?? 0), 0);
};
