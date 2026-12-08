import type { Post } from '$lib/types/posts';
import type { PostEntry, PostMedia, PostsShard } from '$lib/types/switcher';
import { decodeEntities } from './utils/html/decodeEntities';
import { htmlToLines } from './utils/html/htmlToLines';
import { truncateWords } from './utils/text/truncateWords';

const TEXT_MAX = 160;

const mediaPattern = /<(img|source)\b[^>]*?\ssrc="([^"]+)"/;

export const firstMedia = (html: string): PostMedia | undefined => {
	const match = mediaPattern.exec(html);
	return match
		? { kind: match[1] === 'img' ? 'image' : 'video', url: decodeEntities(match[2]) }
		: undefined;
};

const toEntry = ({ id, date, author, tags, html }: Post): PostEntry => ({
	id,
	date: date.slice(0, 10),
	author: author.name,
	tags,
	text: truncateWords(htmlToLines(html).join('\n'), TEXT_MAX),
	media: firstMedia(html)
});

export const toPostsShard = (posts: readonly Post[]): PostsShard => ({
	posts: posts.map(toEntry)
});
