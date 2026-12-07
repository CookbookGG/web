import type { CookbookMeta } from '@cookbookgg/content-tools';
import type { Cookbook, Guide } from '$lib/types/content';
import { cookbookHref } from '../utils/paths/hrefs';

export const buildCookbook = (slug: string, meta: CookbookMeta, guides: Guide[]): Cookbook => ({
	slug,
	title: meta.title,
	href: cookbookHref({ slug }),
	description: meta.description,
	banner: meta.banner,
	avatar: meta.avatar,
	hidden: meta.hidden ?? false,
	guides
});
