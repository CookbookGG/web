import type { Cookbook, ContentIndex, Redirect } from '$lib/types/content';
import type { Glossary } from '$lib/types/glossary';
import type { Post } from '$lib/types/posts';
import { sortBy } from '../utils/arrays/sortBy';

const bySlug = (a: Cookbook, b: Cookbook): number => a.slug.localeCompare(b.slug);

export const buildIndex = (
	cookbooks: Cookbook[],
	redirects: Redirect[],
	feeds: Record<string, Post[]>,
	glossaries: Record<string, Glossary>
): ContentIndex => ({
	cookbooks: sortBy(cookbooks, bySlug),
	redirects,
	feeds,
	glossaries
});
