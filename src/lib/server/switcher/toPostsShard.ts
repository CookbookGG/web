import type { Post } from '$lib/types/posts';
import type { PostEntry, PostsShard } from '$lib/types/switcher';
import { htmlToLines } from './utils/html/htmlToLines';
import { truncateWords } from './utils/text/truncateWords';

const TEXT_MAX = 160;

const toEntry = ({ id, date, author, tags, html }: Post): PostEntry => ({
	id,
	date: date.slice(0, 10),
	author: author.name,
	tags,
	text: truncateWords(htmlToLines(html).join('\n'), TEXT_MAX),
	media: /<(img|video|iframe)\b/.test(html)
});

export const toPostsShard = (posts: readonly Post[]): PostsShard => ({
	posts: posts.map(toEntry)
});
