import { decodeEntities } from './decodeEntities';

const blockEnd = /<\/(p|li|h[1-6]|blockquote|figure)>|<br\s*\/?>/gi;

const cleanLine = (line: string): string => line.replace(/\s+/g, ' ').trim();

export const htmlToLines = (html: string): string[] =>
	decodeEntities(html.replace(blockEnd, '\n').replace(/<[^>]*>/g, ' '))
		.split('\n')
		.map(cleanLine)
		.filter((line) => line !== '');
