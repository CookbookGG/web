import { clipsHref, tagHref } from '$lib/utils/paths/clipsHrefs';
import type { Cookbook, Crumb } from '$lib/types/content';
import { ancestorsOf } from './ancestorsOf';
import { findNode } from './findNode';

const toCrumb =
	(current: boolean) =>
	({ title, href }: { title: string; href: string }): Crumb => ({ title, href, current });

export const breadcrumbsFor = (cookbook: Cookbook, path: readonly string[]): Crumb[] => {
	const node = findNode(cookbook.items, path);
	return node
		? [
				toCrumb(false)(cookbook),
				...ancestorsOf(cookbook.items, path).map(toCrumb(false)),
				toCrumb(true)(node)
			]
		: [];
};

const clipsCrumb = (current: boolean, title: string, href: string): Crumb => ({
	title,
	href,
	current
});

export const landingBreadcrumbs = (cookbook: Cookbook): Crumb[] => [
	clipsCrumb(true, cookbook.title, clipsHref(cookbook.slug))
];

export const clipsBreadcrumbs = (cookbook: Cookbook, page: number): Crumb[] => [
	clipsCrumb(false, cookbook.title, clipsHref(cookbook.slug)),
	clipsCrumb(true, `Page ${page}`, clipsHref(cookbook.slug, page))
];

export const tagBreadcrumbs = (cookbook: Cookbook, tag: string, page: number): Crumb[] => [
	clipsCrumb(false, cookbook.title, clipsHref(cookbook.slug)),
	clipsCrumb(page <= 1, `#${tag}`, tagHref(cookbook.slug, tag)),
	...(page > 1 ? [clipsCrumb(true, `Page ${page}`, tagHref(cookbook.slug, tag, page))] : [])
];
