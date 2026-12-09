export type AuthorLink = { kind: 'twitch' | 'twitter' | 'youtube' | 'website'; href: string };

export type Author = {
	key: string;
	name: string;
	initials: string;
	avatar?: string;
	links: AuthorLink[];
};

export type Post = {
	id: string;
	date: string;
	author: Author;
	tags: string[];
	html: string;
	source?: string;
};

export type TagCount = { tag: string; count: number };

export type Page<T> = { items: T[]; page: number; pageCount: number; total: number };

export type SearchIndex = {
	posts: Array<Omit<Post, 'author'> & { author: string }>;
	authors: Record<string, Omit<Author, 'key'>>;
};
