import type { ValidPost } from '@cookbookgg/content-tools';
import type { Author, Post } from '$lib/types/posts';

export const buildPost = (
	valid: ValidPost,
	html: string,
	authors: Record<string, Author>
): Post => ({
	id: valid.slug,
	date: valid.meta.date,
	author: authors[valid.meta.author],
	tags: valid.meta.tags ?? [],
	html,
	source: valid.meta.source
});
