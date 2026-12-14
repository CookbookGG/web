import type { Cookbook, Crumb } from '$lib/types/content';
import { glossaryHref } from '$lib/utils/paths/glossaryHrefs';
import { resourcesHref } from '$lib/utils/paths/resourcesHrefs';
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

export const glossaryBreadcrumbs = (cookbook: Cookbook): Crumb[] => [
	toCrumb(false)(cookbook),
	toCrumb(true)({ title: 'Glossary', href: glossaryHref(cookbook.slug) })
];

export const resourcesBreadcrumbs = (cookbook: Cookbook): Crumb[] => [
	toCrumb(false)(cookbook),
	toCrumb(true)({ title: 'Resources', href: resourcesHref(cookbook.slug) })
];
