import { escapeAttribute } from './utils/escapeAttribute';
import { shareTags, type Share } from './utils/shareTags';
import { toMetaHtml } from './utils/toMetaHtml';

export const socialHead = (share: Share): string => shareTags(share).map(toMetaHtml).join('\n');

export const linkedHead = (share: Share): string =>
	[
		`<link rel="canonical" href="${escapeAttribute(share.url)}">`,
		toMetaHtml(['name', 'description', share.description]),
		socialHead(share)
	].join('\n');
