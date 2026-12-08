import type { Authors } from '@cookbookgg/content-tools';
import type { Author, AuthorLink } from '$lib/types/posts';
import { initialsFromTitle } from '$lib/utils/strings/initialsFromTitle';

const LINK_KINDS: AuthorLink['kind'][] = ['twitch', 'twitter', 'youtube', 'website'];

type RawAuthor = Authors[string];

const isHttps = (href: string): boolean =>
	URL.canParse(href) && new URL(href).protocol === 'https:';

const toLinks = (links: RawAuthor['links']): AuthorLink[] =>
	LINK_KINDS.flatMap((kind) => {
		const href = links?.[kind];
		return href !== undefined && isHttps(href) ? [{ kind, href }] : [];
	});

const toAuthor = (key: string, raw: RawAuthor): Author => ({
	key,
	name: raw.name,
	initials: initialsFromTitle(raw.name),
	avatar: raw.avatar,
	links: toLinks(raw.links)
});

export const buildAuthors = (authors: Authors): Record<string, Author> =>
	Object.fromEntries(Object.entries(authors).map(([key, raw]) => [key, toAuthor(key, raw)]));
