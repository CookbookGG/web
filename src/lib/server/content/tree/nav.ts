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

export const toCookbookSummaries = (index: ContentIndex): CookbookSummary[] =>
	index.cookbooks.map(({ slug, title, href, avatar }) => ({ slug, title, href, avatar }));
