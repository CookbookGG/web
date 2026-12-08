import type { Element } from 'hast';

const UNLINKABLE_TAGS = new Set([
	'a',
	'h1',
	'h2',
	'h3',
	'h4',
	'h5',
	'h6',
	'code',
	'pre',
	'kbd',
	'samp',
	'figure',
	'figcaption',
	'video',
	'audio',
	'iframe',
	'picture',
	'svg',
	'sup',
	'button',
	'summary'
]);

export const isUnlinkable = ({ tagName, properties }: Element): boolean =>
	UNLINKABLE_TAGS.has(tagName) || properties.dataMedia !== undefined;
