import type { SwitcherItem } from '../../types';

export type RankContext = { recent: readonly string[]; scopeHref?: string };

const RECENT_BASE = 20;
const RECENT_STEP = 2;
const POST_PENALTY = 5;

const recentBoost = (item: SwitcherItem, context: RankContext): number => {
	const rank = context.recent.indexOf(item.href);
	return rank === -1 ? 0 : Math.max(0, RECENT_BASE - RECENT_STEP * rank);
};

const postPenalty = (item: SwitcherItem): number => (item.kind === 'post' ? -POST_PENALTY : 0);

export const boostOf = (item: SwitcherItem, context: RankContext): number =>
	recentBoost(item, context) + postPenalty(item);
