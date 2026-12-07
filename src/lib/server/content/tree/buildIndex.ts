import type { Cookbook, ContentIndex, Redirect } from '$lib/types/content';
import { sortBy } from '../utils/arrays/sortBy';

const bySlug = (a: Cookbook, b: Cookbook): number => a.slug.localeCompare(b.slug);

export const buildIndex = (cookbooks: Cookbook[], redirects: Redirect[]): ContentIndex => ({
	cookbooks: sortBy(cookbooks, bySlug),
	redirects
});
