import { escapeAttribute } from '$lib/server/head/utils/escapeAttribute';
import { toMetaHtml, type MetaTag } from '$lib/server/head/utils/toMetaHtml';
import { homeJsonLd } from './homeJsonLd';

const TITLE = 'cookbook.gg: Melee guides and clips';

const imageTags = (image: string | undefined): MetaTag[] =>
	image
		? [
				['property', 'og:image', image],
				['name', 'twitter:image', image]
			]
		: [];

const metaTags = (origin: string, description: string, image?: string): MetaTag[] => [
	['name', 'description', description],
	['property', 'og:type', 'website'],
	['property', 'og:site_name', 'cookbook.gg'],
	['property', 'og:title', TITLE],
	['property', 'og:description', description],
	['property', 'og:url', origin],
	['name', 'twitter:card', 'summary_large_image'],
	['name', 'twitter:title', TITLE],
	['name', 'twitter:description', description],
	...imageTags(image)
];

export const homeHead = (origin: string, description: string, image?: string): string =>
	[
		`<title>${escapeAttribute(TITLE)}</title>`,
		`<link rel="canonical" href="${escapeAttribute(origin)}">`,
		...metaTags(origin, description, image).map(toMetaHtml),
		homeJsonLd(origin, description)
	].join('\n');
