import { escapeAttribute } from './escapeAttribute';

export type MetaTag = readonly [key: 'name' | 'property', id: string, content: string];

export const toMetaHtml = ([key, id, content]: MetaTag): string =>
	`<meta ${key}="${id}" content="${escapeAttribute(content)}">`;
