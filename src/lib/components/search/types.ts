import type { Post } from '$lib/types/posts';

export type SearchablePost = Post & { haystack: string };

export type ParsedQuery = { tags: string[]; terms: string[] };
