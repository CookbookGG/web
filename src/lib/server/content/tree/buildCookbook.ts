import { cookbookHref, type CookbookMeta } from '@cookbookgg/content-tools';
import type { Cookbook, Node } from '$lib/types/content';

export const buildCookbook = (
	slug: string,
	meta: CookbookMeta,
	items: Node[],
	postCount: number,
	glossaryCount: number,
	resourceCount: number
): Cookbook => ({
	slug,
	title: meta.title,
	href: cookbookHref(slug),
	description: meta.description,
	banner: meta.banner,
	avatar: meta.avatar,
	hidden: meta.hidden ?? false,
	items,
	postCount,
	glossaryCount,
	resourceCount
});
