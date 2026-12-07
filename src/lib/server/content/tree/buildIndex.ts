import type { Cookbook, ContentIndex, Redirect } from '$lib/types/content';
import type { Post } from '$lib/types/posts';
import { sortBy } from '../utils/arrays/sortBy';

const bySlug = (a: Cookbook, b: Cookbook): number => a.slug.localeCompare(b.slug);

export const buildIndex = (
	cookbooks: Cookbook[],
	redirects: Redirect[],
	feeds: Record<string, Post[]>
): ContentIndex => ({
	cookbooks: sortBy(cookbooks, bySlug),
	redirects,
	feeds
});
