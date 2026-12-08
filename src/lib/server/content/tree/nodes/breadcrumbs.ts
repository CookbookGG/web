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
