import type { SwitcherItem } from '../../types';
import { boostOf, type RankContext } from './boosts';
import { compareRanked, type Ranked } from './compareRanked';
import { parseScope } from './parseScope';
import { scoreItem } from './scoreItem';
import { tokenize } from './tokenize';

const RESULT_LIMIT = 50;

const scopeCandidates = (items: readonly SwitcherItem[]) =>
	items
		.filter((item) => item.kind === 'cookbook')
		.map((item) => ({ slug: item.cookbook, title: item.title }));

const rankOne =
	(tokens: readonly string[], context: RankContext) =>
	(item: SwitcherItem): Ranked[] => {
		const score = scoreItem(item, tokens);
		return score === undefined ? [] : [{ item, score: score + boostOf(item, tokens, context) }];
	};

export const rankItems = (
	items: readonly SwitcherItem[],
	query: string,
	context: RankContext
): SwitcherItem[] => {
	const scope = parseScope(tokenize(query), scopeCandidates(items));
	return items
		.filter((item) => scope.cookbook === undefined || item.cookbook === scope.cookbook)
		.flatMap(rankOne(scope.tokens, context))
		.sort(compareRanked)
		.slice(0, RESULT_LIMIT)
		.map(({ item }) => item);
};
