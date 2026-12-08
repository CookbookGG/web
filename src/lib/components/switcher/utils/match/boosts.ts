import type { SwitcherItem } from '../../types';

export type RankContext = { cookbook: string; recent: readonly string[]; scopeHref?: string };

const CURRENT_COOKBOOK = 10;
const RECENT_BASE = 20;
const RECENT_STEP = 2;
const COOKBOOK_PREFIX = 15;
const NAMED_COOKBOOK = 25;
const POST_PENALTY = 5;

const currentCookbookBoost = (item: SwitcherItem, context: RankContext): number =>
	item.cookbook === context.cookbook ? CURRENT_COOKBOOK : 0;

const recentBoost = (item: SwitcherItem, context: RankContext): number => {
	const rank = context.recent.indexOf(item.href);
	return rank === -1 ? 0 : Math.max(0, RECENT_BASE - RECENT_STEP * rank);
};

const cookbookPrefixBoost = (item: SwitcherItem, tokens: readonly string[]): number =>
	item.kind === 'cookbook' && tokens[0] !== undefined && item.folded.title.startsWith(tokens[0])
		? COOKBOOK_PREFIX
		: 0;

const namesItsCookbook = (item: SwitcherItem, token: string): boolean =>
	item.cookbook === token || item.folded.trail.split(' ')[0] === token;

const namedCookbookBoost = (item: SwitcherItem, tokens: readonly string[]): number =>
	tokens.length > 1 && namesItsCookbook(item, tokens[0]) ? NAMED_COOKBOOK : 0;

const postPenalty = (item: SwitcherItem): number => (item.kind === 'post' ? -POST_PENALTY : 0);

export const boostOf = (
	item: SwitcherItem,
	tokens: readonly string[],
	context: RankContext
): number =>
	currentCookbookBoost(item, context) +
	recentBoost(item, context) +
	cookbookPrefixBoost(item, tokens) +
	namedCookbookBoost(item, tokens) +
	postPenalty(item);
