import { plainText } from '$lib/server/head/utils/plainText';
import { truncateWords } from '$lib/server/switcher/utils/text/truncateWords';
import type { Post } from '$lib/types/posts';

const DESCRIPTION_MAX = 200;
const TEXT_MIN = 60;
const SEPARATOR = '\n';
const linkOnlyParagraph = /<p>\s*<a\b[^>]*>[^<]*<\/a>\s*<\/p>/g;

export const postDescription = ({ html, source }: Post): string => {
	const reserved = source ? source.length + SEPARATOR.length : 0;
	const text = truncateWords(
		plainText(html.replace(linkOnlyParagraph, '')),
		Math.max(TEXT_MIN, DESCRIPTION_MAX - reserved)
	);
	const parts = [text, source].filter(Boolean);
	return parts.join(SEPARATOR);
};
