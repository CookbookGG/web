import type { Author, Post, SearchIndex } from '$lib/types/posts';

const toIndexedPost = ({ id, date, author, tags, html }: Post): SearchIndex['posts'][number] => ({
	id,
	date,
	author: author.key,
	tags,
	html
});

const toIndexedAuthor = ({ name, initials, avatar, links }: Author): Omit<Author, 'key'> => ({
	name,
	initials,
	avatar,
	links
});

const authorsOf = (posts: Post[]): Author[] => [
	...new Map(posts.map(({ author }) => [author.key, author])).values()
];

export const toSearchIndex = (posts: Post[]): SearchIndex => ({
	posts: posts.map(toIndexedPost),
	authors: Object.fromEntries(
		authorsOf(posts).map((author) => [author.key, toIndexedAuthor(author)])
	)
});
