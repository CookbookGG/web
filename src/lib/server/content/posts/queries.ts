import { POSTS_PER_PAGE } from '$lib/config/clips';
import type { ContentIndex } from '$lib/types/content';
import type { Page, Post } from '$lib/types/posts';
import { paginate } from '$lib/utils/arrays/paginate';
import { range } from '$lib/utils/arrays/range';
import { tagCounts } from './tags/tagCounts';

export type ClipsParams = { cookbook: string; page: string };
export type TagParams = { cookbook: string; tag: string; page: string };
export type PostParams = { cookbook: string; id: string };

const feedsOf = (index: ContentIndex): Array<[string, Post[]]> =>
	Object.entries(index.feeds).filter(([, posts]) => posts.length > 0);

const pageCountOf = (posts: Post[]): number =>
	Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));

const laterPages = (posts: Post[]): number[] => range(2, pageCountOf(posts));

const withTag = (posts: Post[], tag: string): Post[] =>
	posts.filter((post) => post.tags.includes(tag));

const inRange = <T>(page: Page<T>, n: number): Page<T> | null =>
	Number.isInteger(n) && n >= 1 && n <= page.pageCount ? page : null;

const toClipsParams = ([cookbook, posts]: [string, Post[]]): ClipsParams[] =>
	laterPages(posts).map((n) => ({ cookbook, page: String(n) }));

const toTagParams = ([cookbook, posts]: [string, Post[]]): TagParams[] =>
	tagCounts(posts).flatMap(({ tag }) => [
		{ cookbook, tag, page: '' },
		...laterPages(withTag(posts, tag)).map((n) => ({ cookbook, tag, page: String(n) }))
	]);

const toTagJsonParams = ([cookbook, posts]: [string, Post[]]): TagParams[] =>
	tagCounts(posts).flatMap(({ tag }) =>
		laterPages(withTag(posts, tag)).map((n) => ({ cookbook, tag, page: String(n) }))
	);

export const findFeed = (index: ContentIndex, cookbook: string): Post[] =>
	index.feeds[cookbook] ?? [];

export const findPost = (index: ContentIndex, cookbook: string, id: string): Post | undefined =>
	findFeed(index, cookbook).find((post) => post.id === id);

export const feedPage = (index: ContentIndex, cookbook: string, n: number): Page<Post> | null => {
	const posts = findFeed(index, cookbook);
	return posts.length === 0 ? null : inRange(paginate(posts, n, POSTS_PER_PAGE), n);
};

export const tagPage = (
	index: ContentIndex,
	cookbook: string,
	tag: string,
	n: number
): Page<Post> | null => {
	const posts = withTag(findFeed(index, cookbook), tag);
	return posts.length === 0 ? null : inRange(paginate(posts, n, POSTS_PER_PAGE), n);
};

export const listClipsParams = (index: ContentIndex): ClipsParams[] =>
	feedsOf(index).flatMap(toClipsParams);

const toPostParams = ([cookbook, posts]: [string, Post[]]): PostParams[] =>
	posts.map(({ id }) => ({ cookbook, id }));

export const listPostParams = (index: ContentIndex): PostParams[] =>
	feedsOf(index).flatMap(toPostParams);

export const listTagParams = (index: ContentIndex): TagParams[] =>
	feedsOf(index).flatMap(toTagParams);

export const listPageJsonParams = listClipsParams;

export const listTagPageJsonParams = (index: ContentIndex): TagParams[] =>
	feedsOf(index).flatMap(toTagJsonParams);
