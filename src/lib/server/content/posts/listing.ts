import type { Cookbook } from '$lib/types/content';
import type { Page, Post, TagCount } from '$lib/types/posts';
import { pageTitle } from '$lib/utils/strings/pageTitle';
import { tagCounts } from './tags/tagCounts';

const TOP_TAG_LIMIT = 20;

export type Listing = {
	cookbook: string;
	title: string;
	heading: string;
	page: Page<Post>;
	tags: TagCount[];
	tag?: string;
	thin: boolean;
};

const topTags = (posts: Post[]): TagCount[] => tagCounts(posts).slice(0, TOP_TAG_LIMIT);

const feedTitle = (cookbook: Cookbook, page: number): string =>
	page <= 1 ? pageTitle(cookbook.title) : pageTitle(`${cookbook.title} clips, page ${page}`);

export const feedListing = (cookbook: Cookbook, feed: Post[], page: Page<Post>): Listing => ({
	cookbook: cookbook.slug,
	title: feedTitle(cookbook, page.page),
	heading: `${cookbook.title} clips`,
	page,
	tags: topTags(feed),
	thin: false
});

export const tagListing = (
	cookbook: Cookbook,
	feed: Post[],
	tag: string,
	page: Page<Post>,
	thin: boolean
): Listing => ({
	cookbook: cookbook.slug,
	title: pageTitle(`${cookbook.title} #${tag} clips`),
	heading: `${cookbook.title} #${tag} clips`,
	page,
	tags: topTags(feed),
	tag,
	thin
});
