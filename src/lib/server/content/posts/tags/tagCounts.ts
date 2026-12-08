import type { Post, TagCount } from '$lib/types/posts';
import { sortBy } from '../../utils/arrays/sortBy';

const byCountDesc = (a: TagCount, b: TagCount): number => b.count - a.count;

const byName = (a: TagCount, b: TagCount): number => a.tag.localeCompare(b.tag);

const countOf = (posts: Post[]): Map<string, number> =>
	posts
		.flatMap((post) => post.tags)
		.reduce(
			(counts, tag) => counts.set(tag, (counts.get(tag) ?? 0) + 1),
			new Map<string, number>()
		);

export const tagCounts = (posts: Post[]): TagCount[] =>
	sortBy(
		[...countOf(posts)].map(([tag, count]) => ({ tag, count })),
		byCountDesc,
		byName
	);
