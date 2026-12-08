import { MIN_INDEXED_TAG_POSTS } from '$lib/config/clips';
import type { ContentIndex } from '$lib/types/content';
import { clipsHref, tagHref } from '$lib/utils/paths/clipsHrefs';
import { findFeed, listClipsParams } from './queries';
import { tagCounts } from './tags/tagCounts';

const pageHrefsOf = (index: ContentIndex, listed: Set<string>): string[] =>
	listClipsParams(index)
		.filter(({ cookbook }) => listed.has(cookbook))
		.map(({ cookbook, page }) => clipsHref(cookbook, Number(page)));

const tagHrefsOf = (index: ContentIndex, cookbook: string): string[] =>
	tagCounts(findFeed(index, cookbook))
		.filter(({ count }) => count >= MIN_INDEXED_TAG_POSTS)
		.map(({ tag }) => tagHref(cookbook, tag));

export const clipsSitemapHrefs = (index: ContentIndex, cookbooks: string[]): string[] => [
	...pageHrefsOf(index, new Set(cookbooks)),
	...cookbooks.flatMap((cookbook) => tagHrefsOf(index, cookbook))
];
