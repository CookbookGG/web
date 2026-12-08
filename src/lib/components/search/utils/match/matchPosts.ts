import type { ParsedQuery, SearchablePost } from '../../types';

const hasAllTags = (post: SearchablePost, tags: string[]): boolean =>
	tags.every((tag) => post.tags.includes(tag));

const hasAllTerms = (post: SearchablePost, terms: string[]): boolean =>
	terms.every((term) => post.haystack.includes(term));

export const matchPosts = (
	posts: readonly SearchablePost[],
	{ tags, terms }: ParsedQuery
): SearchablePost[] => posts.filter((post) => hasAllTags(post, tags) && hasAllTerms(post, terms));
