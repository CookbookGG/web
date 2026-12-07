import type { Cookbook, Guide, SectionRef } from '$lib/types/content';

export const cookbookHref = (cookbook: Pick<Cookbook, 'slug'>): string => `/${cookbook.slug}`;

export const guideHref = (cookbook: Pick<Cookbook, 'slug'>, guide: Pick<Guide, 'slug'>): string =>
	`${cookbookHref(cookbook)}/${guide.slug}`;

export const sectionHref = (ref: SectionRef): string =>
	`/${ref.cookbook}/${ref.guide}/${ref.section}`;
