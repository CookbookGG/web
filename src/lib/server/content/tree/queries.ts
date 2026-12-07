import type {
	ContentIndex,
	Cookbook,
	Guide,
	Redirect,
	Section,
	SectionRef,
	SectionSummary
} from '$lib/types/content';
import { adjacent } from '../utils/arrays/adjacent';
import { sectionHref } from '../utils/paths/hrefs';

type CookbookParams = { cookbook: string };
type GuideParams = CookbookParams & { guide: string };
type SectionParams = GuideParams & { section: string };

const segmentsOf = (path: string): string[] => path.split('/').filter(Boolean);

const redirectSegments = (index: ContentIndex, depth: number): string[][] =>
	index.redirects
		.map(({ from }) => segmentsOf(from))
		.filter((segments) => segments.length === depth);

const distinctParams = <T extends Record<string, string>>(params: T[]): T[] => [
	...new Map(params.map((param) => [JSON.stringify(param), param])).values()
];

const sectionsOf = (cookbook: Cookbook): Section[] =>
	cookbook.guides.flatMap((guide) => guide.sections);

export const findCookbook = (index: ContentIndex, slug: string): Cookbook | undefined =>
	index.cookbooks.find((cookbook) => cookbook.slug === slug);

export const findGuide = (
	index: ContentIndex,
	cookbook: string,
	guide: string
): Guide | undefined =>
	findCookbook(index, cookbook)?.guides.find((candidate) => candidate.slug === guide);

export const findSection = (index: ContentIndex, ref: SectionRef): Section | undefined =>
	findGuide(index, ref.cookbook, ref.guide)?.sections.find(
		(section) => section.slug === ref.section
	);

export const findRedirect = (index: ContentIndex, path: string): Redirect | undefined =>
	index.redirects.find(({ from }) => from === path);

export const isListed = (cookbook: Cookbook): boolean => !cookbook.hidden;

export const listedCookbooks = (index: ContentIndex): Cookbook[] =>
	index.cookbooks.filter(isListed);

export const firstCookbookHref = (index: ContentIndex): string =>
	(listedCookbooks(index)[0] ?? index.cookbooks[0]).href;

export const firstSectionHref = (guide: Guide): string | undefined => guide.sections[0]?.href;

export const listCookbookParams = (index: ContentIndex): CookbookParams[] =>
	index.cookbooks.map(({ slug }) => ({ cookbook: slug }));

export const listGuideParams = (index: ContentIndex): GuideParams[] =>
	distinctParams([
		...index.cookbooks.flatMap((cookbook) =>
			cookbook.guides.map((guide) => ({ cookbook: cookbook.slug, guide: guide.slug }))
		),
		...redirectSegments(index, 2).map(([cookbook, guide]) => ({ cookbook, guide }))
	]);

export const listSectionParams = (index: ContentIndex): SectionParams[] =>
	distinctParams([
		...index.cookbooks.flatMap(sectionsOf).map(({ cookbook, guide, section }) => ({
			cookbook,
			guide,
			section
		})),
		...redirectSegments(index, 3).map(([cookbook, guide, section]) => ({
			cookbook,
			guide,
			section
		}))
	]);

const toSummary = (section: Section | undefined): SectionSummary | undefined =>
	section && { slug: section.slug, title: section.title, href: section.href };

const neighboursAt = (sections: Section[], position: number) => {
	if (position < 0) return {};
	const { prev, next } = adjacent(sections, position);
	return { prev: toSummary(prev), next: toSummary(next) };
};

export const sectionNeighbours = (
	index: ContentIndex,
	ref: SectionRef
): { prev?: SectionSummary; next?: SectionSummary } => {
	const cookbook = findCookbook(index, ref.cookbook);
	const sections = cookbook ? sectionsOf(cookbook) : [];
	return neighboursAt(
		sections,
		sections.findIndex((section) => sectionHref(section) === sectionHref(ref))
	);
};
