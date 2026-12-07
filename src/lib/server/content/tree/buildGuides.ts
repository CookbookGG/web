import { titleFromSlug, type CookbookMeta } from '@cookbookgg/content-tools';
import type { Guide, Section } from '$lib/types/content';
import { orderByListThenAlpha } from '../utils/arrays/orderByListThenAlpha';
import { guideHref } from '../utils/paths/hrefs';

type GuideEntry = NonNullable<CookbookMeta['guides']>[number];

const distinct = (items: string[]): string[] => [...new Set(items)];

const titleOf = (entries: readonly GuideEntry[], slug: string): string =>
	entries.find((entry) => entry.slug === slug)?.title ?? titleFromSlug(slug);

const toGuide =
	(cookbook: string, entries: readonly GuideEntry[], sections: Section[]) =>
	(slug: string): Guide => ({
		slug,
		title: titleOf(entries, slug),
		href: guideHref({ slug: cookbook }, { slug }),
		sections: sections.filter((section) => section.cookbook === cookbook && section.guide === slug)
	});

export const buildGuides = (cookbook: string, meta: CookbookMeta, sections: Section[]): Guide[] => {
	const entries = meta.guides ?? [];
	const slugs = distinct(
		sections.filter((section) => section.cookbook === cookbook).map((section) => section.guide)
	);
	return orderByListThenAlpha(
		slugs,
		(slug) => slug,
		entries.map((entry) => entry.slug),
		(slug) => slug
	).map(toGuide(cookbook, entries, sections));
};
