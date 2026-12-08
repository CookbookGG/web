import type { SearchablePost } from '../../types';

export const countTags = (posts: readonly SearchablePost[]): Map<string, number> =>
	posts
		.flatMap((post) => post.tags)
		.reduce(
			(counts, tag) => counts.set(tag, (counts.get(tag) ?? 0) + 1),
			new Map<string, number>()
		);
