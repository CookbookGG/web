import type { ContentIndex, Cookbook, CookbookSummary, NavCookbook } from '$lib/types/content';
import { toNavNode } from './nodes/toNav';
import { isListed, listedCookbooks } from './queries';
import { sortByScore } from './size/sortByScore';

export const toNavCookbook = (cookbook: Cookbook): NavCookbook => ({
	...cookbook,
	items: cookbook.items.map(toNavNode)
});

const toCookbookSummary = ({ slug, title, href, avatar }: Cookbook): CookbookSummary => ({
	slug,
	title,
	href,
	avatar
});

const withCurrentUnlisted = (listed: Cookbook[], current: Cookbook): Cookbook[] =>
	isListed(current) ? listed : [...listed, current];

export const toCookbookSummaries = (index: ContentIndex, current: Cookbook): CookbookSummary[] =>
	withCurrentUnlisted(sortByScore(listedCookbooks(index)), current).map(toCookbookSummary);
