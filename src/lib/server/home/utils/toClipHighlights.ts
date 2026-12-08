import { firstMedia } from '$lib/server/switcher/toPostsShard';
import { firstParagraphText } from '$lib/server/switcher/utils/html/firstParagraphText';
import { truncateWords } from '$lib/server/switcher/utils/text/truncateWords';
import type { ClipHighlight } from '$lib/types/home';
import type { Post } from '$lib/types/posts';
import { formatPostDate } from '$lib/utils/dates/formatPostDate';
import { clipsHref } from '$lib/utils/paths/clipsHrefs';

const TEXT_MAX = 140;

const thumbnailOf = (html: string): string | undefined => {
	const media = firstMedia(html);
	return media?.kind === 'image' ? media.url : undefined;
};

const toHighlight =
	(cookbook: string) =>
	({ id, date, author, tags, html }: Post): ClipHighlight => ({
		id,
		href: `${clipsHref(cookbook)}#post-${id}`,
		author: author.name,
		date,
		dateLabel: formatPostDate(date),
		tags,
		text: truncateWords(firstParagraphText(html) ?? '', TEXT_MAX),
		thumbnail: thumbnailOf(html)
	});

export const toClipHighlights = (
	cookbook: string,
	posts: readonly Post[],
	count: number
): ClipHighlight[] => posts.slice(0, count).map(toHighlight(cookbook));
