import { POSTS_PER_PAGE } from '$lib/config/clips';
import { clipsHref } from '$lib/utils/paths/clipsHrefs';
import { foldText } from '$lib/utils/strings/foldText';
import type { PostEntry, PostsShard } from '$lib/types/switcher';
import type { SwitcherItem } from '../../types';
import { firstLine } from './firstLine';

type CookbookRef = { slug: string; title: string; avatar?: string };

const hrefOf = (cookbook: string, id: string, position: number): string =>
	`${clipsHref(cookbook, Math.floor(position / POSTS_PER_PAGE) + 1)}#post-${id}`;

const searchableTrail = (cookbook: CookbookRef, entry: PostEntry): string =>
	foldText(
		[cookbook.title, 'clips', entry.author, ...entry.tags.map((tag) => `#${tag}`)].join(' ')
	);

const toItem =
	(cookbook: CookbookRef) =>
	(entry: PostEntry, position: number): SwitcherItem => {
		const href = hrefOf(cookbook.slug, entry.id, position);
		return {
			key: `post:${cookbook.slug}:${entry.id}`,
			kind: 'post',
			title: firstLine(entry.text) || 'Media post',
			href,
			cookbook: cookbook.slug,
			trail: [cookbook.title, 'clips'],
			avatar: cookbook.avatar,
			post: {
				author: entry.author,
				date: entry.date,
				tags: entry.tags,
				text: entry.text,
				media: entry.media
			},
			folded: {
				title: foldText(entry.text.replace(/\n/g, ' ')),
				trail: searchableTrail(cookbook, entry)
			}
		};
	};

export const toPostItems = (shard: PostsShard, cookbook: CookbookRef): SwitcherItem[] =>
	shard.posts.map(toItem(cookbook));
