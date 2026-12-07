import type {
	ContentIndex,
	Cookbook,
	CookbookSummary,
	NavCookbook,
	NavGuide,
	Guide,
	Section,
	SectionSummary
} from '$lib/types/content';
import { isListed, listedCookbooks } from './queries';

const toSectionSummary = ({ slug, title, href }: Section): SectionSummary => ({
	slug,
	title,
	href
});

const toNavGuide = (guide: Guide): NavGuide => ({
	...guide,
	sections: guide.sections.map(toSectionSummary)
});

export const toNavCookbook = (cookbook: Cookbook): NavCookbook => ({
	...cookbook,
	guides: cookbook.guides.map(toNavGuide)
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
	withCurrentUnlisted(listedCookbooks(index), current).map(toCookbookSummary);
