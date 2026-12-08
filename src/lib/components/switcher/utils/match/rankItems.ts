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
	(tokens: readonly string[], context: RankContext, loose: boolean) =>
	(item: SwitcherItem): Ranked[] => {
		const score = scoreItem(item, tokens, loose);
		return score === undefined ? [] : [{ item, score: score + boostOf(item, context) }];
	};

const rankWith = (
	candidates: readonly SwitcherItem[],
	tokens: readonly string[],
	context: RankContext,
	loose: boolean
): SwitcherItem[] =>
	candidates
		.flatMap(rankOne(tokens, context, loose))
		.sort(compareRanked)
		.map(({ item }) => item);

export const rankItems = (
	items: readonly SwitcherItem[],
	query: string,
	context: RankContext
): SwitcherItem[] => {
	const postCap = context.scopeHref === undefined ? POSTS_UNSCOPED : POSTS_SCOPED;
	const candidates = items.filter((item) => isWithin(item, context.scopeHref));
	const tokens = tokenize(query);
	const strict = rankWith(candidates, tokens, context, false);
	const ranked = strict.length > 0 ? strict : rankWith(candidates, tokens, context, true);
	return capPosts(ranked, postCap).slice(0, RESULT_LIMIT);
};
