import { foldText } from '$lib/utils/strings/foldText';
import type { SwitcherItem } from '../../types';
import type { Scorer } from './scoreItem';

const TAG_EXACT = 110;
const TAG_PARTIAL = 90;
const AUTHOR = 65;
const TEXT_MAX = 60;
const TAG_MARK = '#';

const bestOf = (scores: readonly (number | undefined)[]): number | undefined =>
	scores.reduce<number | undefined>(
		(best, score) => (score === undefined ? best : Math.max(best ?? 0, score)),
		undefined
	);

const tagScore = (token: string, tag: string): number | undefined =>
	tag === token ? TAG_EXACT : tag.includes(token) ? TAG_PARTIAL : undefined;

const tagsScore = (token: string, tags: readonly string[]): number | undefined =>
	bestOf(tags.map((tag) => tagScore(token, foldText(tag))));

const authorScore = (token: string, author: string): number | undefined =>
	foldText(author).includes(token) ? AUTHOR : undefined;

const textScore = (token: string, item: SwitcherItem, scorer: Scorer): number | undefined => {
	const score = scorer(token, item.folded.title);
	return score === undefined ? undefined : Math.min(score, TEXT_MAX);
};

export const scorePostToken = (
	token: string,
	item: SwitcherItem,
	scorer: Scorer
): number | undefined => {
	const tags = item.post?.tags ?? [];
	if (token.startsWith(TAG_MARK)) return tagsScore(token.slice(TAG_MARK.length), tags);
	return bestOf([
		tagsScore(token, tags),
		authorScore(token, item.post?.author ?? ''),
		textScore(token, item, scorer)
	]);
};
