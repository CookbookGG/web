import { plainText } from './plainText';

const figurePattern = /<figure\b[\s\S]*?<\/figure>/g;
const listItemPattern = /<li\b[^>]*>(\s*<p\b[^>]*>)?/gi;
const lineBreakPattern =
	/<\/(?:p|li|h[1-6]|blockquote|div|tr|pre|summary)>|<br\s*\/?>|<[uo]l\b[^>]*>/gi;
const emptyLinePattern = /^•?$/;

const BULLET = '• ';

export const textLines = (html: string): string =>
	html
		.replace(figurePattern, ' ')
		.replace(/\s+/g, ' ')
		.replace(listItemPattern, `\n${BULLET}`)
		.replace(lineBreakPattern, '\n')
		.split('\n')
		.map(plainText)
		.filter((line) => !emptyLinePattern.test(line))
		.join('\n');
