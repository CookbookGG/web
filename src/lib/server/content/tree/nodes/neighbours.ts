import type { Cookbook, SectionSummary } from '$lib/types/content';
import { adjacent } from '../../utils/arrays/adjacent';
import { flattenPages } from './flattenPages';

type Neighbours = { prev?: SectionSummary; next?: SectionSummary };

const toSummary = (
	page: { slug: string; title: string; href: string } | undefined
): SectionSummary | undefined => page && { slug: page.slug, title: page.title, href: page.href };

export const pageNeighbours = (cookbook: Cookbook, href: string): Neighbours => {
	const pages = flattenPages(cookbook.items);
	const position = pages.findIndex((page) => page.href === href);
	if (position < 0) return {};
	const { prev, next } = adjacent(pages, position);
	return { prev: toSummary(prev), next: toSummary(next) };
};
