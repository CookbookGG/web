import type { ShareImage } from './cookbookImage';
import type { ShareVideo } from './mp4Video';
import type { MetaTag } from './toMetaHtml';

export type Share = {
	url: string;
	title: string;
	description: string;
	type?: 'website' | 'article';
	image?: ShareImage;
	video?: ShareVideo;
};

const imageTags = (image: ShareImage | undefined): MetaTag[] =>
	image
		? [
				['property', 'og:image', image.url],
				['name', 'twitter:image', image.url]
			]
		: [];

const secureTags = (url: string): MetaTag[] =>
	url.startsWith('https:') ? [['property', 'og:video:secure_url', url]] : [];

const sizeTags = ({ size }: ShareVideo): MetaTag[] =>
	size
		? [
				['property', 'og:video:width', String(size.width)],
				['property', 'og:video:height', String(size.height)]
			]
		: [];

const videoTags = (video: ShareVideo | undefined): MetaTag[] =>
	video
		? [
				['property', 'og:video', video.url],
				...secureTags(video.url),
				['property', 'og:video:type', 'video/mp4'],
				...sizeTags(video)
			]
		: [];

export const shareTags = (share: Share): MetaTag[] => [
	['property', 'og:type', share.video ? 'video.other' : (share.type ?? 'article')],
	['property', 'og:site_name', 'cookbook.gg'],
	['property', 'og:title', share.title],
	['property', 'og:description', share.description],
	['property', 'og:url', share.url],
	['name', 'twitter:card', share.image?.wide ? 'summary_large_image' : 'summary'],
	['name', 'twitter:title', share.title],
	['name', 'twitter:description', share.description],
	...imageTags(share.image),
	...videoTags(share.video)
];
