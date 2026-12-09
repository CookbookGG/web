import type { Post, SearchIndex } from '$lib/types/posts';
import type { SearchablePost } from '../../types';
import { foldText } from '$lib/utils/strings/foldText';
import { htmlToText } from '../text/htmlToText';

const toPost =
	(index: SearchIndex) =>
	(entry: SearchIndex['posts'][number]): Post => ({
		...entry,
		author: { key: entry.author, ...index.authors[entry.author] }
	});

const withHaystack = (post: Post): SearchablePost => ({
	...post,
	haystack: foldText([htmlToText(post.html), post.author.name, ...post.tags, post.source].join(' '))
});

export const toSearchable = (index: SearchIndex): SearchablePost[] =>
	index.posts.map(toPost(index)).map(withHaystack);
