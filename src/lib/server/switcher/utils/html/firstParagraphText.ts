import { decodeEntities } from './decodeEntities';

const paragraphPattern = /<p\b[^>]*>([\s\S]*?)<\/p>/g;

const plainText = (html: string): string =>
	decodeEntities(html.replace(/<[^>]*>/g, ' '))
		.replace(/\s+/g, ' ')
		.trim();

export const firstParagraphText = (html: string): string | undefined =>
	[...html.matchAll(paragraphPattern)]
		.map((match) => plainText(match[1]))
		.find((text) => text !== '');
