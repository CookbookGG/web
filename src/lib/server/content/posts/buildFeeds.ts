import type { Post } from '$lib/types/posts';
import { sortBy } from '../utils/arrays/sortBy';

export type FeedEntry = { cookbook: string; post: Post };

const timeOf = (post: Post): number => Date.parse(post.date);

const newestFirst = (a: FeedEntry, b: FeedEntry): number => timeOf(b.post) - timeOf(a.post);

const higherIdFirst = (a: FeedEntry, b: FeedEntry): number => b.post.id.localeCompare(a.post.id);

const feedOf =
	(sorted: FeedEntry[]) =>
	(cookbook: string): [string, Post[]] => [
		cookbook,
		sorted.filter((entry) => entry.cookbook === cookbook).map(({ post }) => post)
	];

export const buildFeeds = (entries: FeedEntry[]): Record<string, Post[]> => {
	const sorted = sortBy(entries, newestFirst, higherIdFirst);
	const cookbooks = [...new Set(sorted.map(({ cookbook }) => cookbook))];
	return Object.fromEntries(cookbooks.map(feedOf(sorted)));
};
