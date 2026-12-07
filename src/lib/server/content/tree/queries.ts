import type { ContentIndex, Cookbook, Redirect } from '$lib/types/content';

type CookbookParams = { cookbook: string };

export const findCookbook = (index: ContentIndex, slug: string): Cookbook | undefined =>
	index.cookbooks.find((cookbook) => cookbook.slug === slug);

export const findRedirect = (index: ContentIndex, path: string): Redirect | undefined =>
	index.redirects.find(({ from }) => from === path);

export const isListed = (cookbook: Cookbook): boolean => !cookbook.hidden;

export const listedCookbooks = (index: ContentIndex): Cookbook[] =>
	index.cookbooks.filter(isListed);

export const firstCookbookHref = (index: ContentIndex): string =>
	(listedCookbooks(index)[0] ?? index.cookbooks[0]).href;

export const listCookbookParams = (index: ContentIndex): CookbookParams[] =>
	index.cookbooks.map(({ slug }) => ({ cookbook: slug }));
