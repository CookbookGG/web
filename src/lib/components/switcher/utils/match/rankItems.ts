import type { SwitcherItem } from '../../types';
import { isWithin } from '../scope/isWithin';
import { boostOf, type RankContext } from './boosts';
import { capPosts } from './capPosts';
import { compareRanked, type Ranked } from './compareRanked';
import { scoreItem } from './scoreItem';
import { tokenize } from './tokenize';

const RESULT_LIMIT = 50;
const POSTS_UNSCOPED = 5;
const POSTS_SCOPED = 25;

const rankOne =
	(tokens: readonly string[], context: RankContext) =>
	(item: SwitcherItem): Ranked[] => {
		const score = scoreItem(item, tokens);
		return score === undefined ? [] : [{ item, score: score + boostOf(item, context) }];
	};

export const rankItems = (
	items: readonly SwitcherItem[],
	query: string,
	context: RankContext
): SwitcherItem[] => {
	const postCap = context.scopeHref === undefined ? POSTS_UNSCOPED : POSTS_SCOPED;
	const ranked = items
		.filter((item) => isWithin(item, context.scopeHref))
		.flatMap(rankOne(tokenize(query), context))
		.sort(compareRanked)
		.map(({ item }) => item);
	return capPosts(ranked, postCap).slice(0, RESULT_LIMIT);
};
