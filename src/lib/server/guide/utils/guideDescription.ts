import { textLines } from '$lib/server/head/utils/textLines';
import { truncateWords } from '$lib/server/switcher/utils/text/truncateWords';
import type { Node } from '$lib/types/content';

const DESCRIPTION_MAX = 1000;

const contentText = (node: Node): string =>
	node.kind === 'page'
		? textLines(node.html)
		: node.children.map(({ title }) => `• ${title}`).join('\n');

export const guideDescription = (node: Node): string =>
	truncateWords(contentText(node) || node.description || '', DESCRIPTION_MAX);
