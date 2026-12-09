import { plainText } from '$lib/server/head/utils/plainText';
import { truncateWords } from '$lib/server/switcher/utils/text/truncateWords';
import type { Node } from '$lib/types/content';

const DESCRIPTION_MAX = 200;

const figurePattern = /<figure\b[\s\S]*?<\/figure>/g;
const paragraphPattern = /<p\b[^>]*>[\s\S]*?<\/p>/g;

const firstParagraph = (html: string): string | undefined =>
	(html.replace(figurePattern, ' ').match(paragraphPattern) ?? []).map(plainText).find(Boolean);

const contentText = (node: Node): string =>
	node.kind === 'page'
		? (firstParagraph(node.html) ?? plainText(node.html))
		: node.children.map(({ title }) => title).join(', ');

export const guideDescription = (node: Node): string =>
	truncateWords(node.description || contentText(node), DESCRIPTION_MAX);
