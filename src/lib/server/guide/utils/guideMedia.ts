import type { ShareImage } from '$lib/server/head/utils/cookbookImage';
import { mp4Video, type ShareVideo } from '$lib/server/head/utils/mp4Video';
import { decodeEntities } from '$lib/server/switcher/utils/html/decodeEntities';

export type GuideMedia = { image?: ShareImage; video?: ShareVideo };

const mediaPattern =
	/<video\b[^>]*\bdata-media="video"[\s\S]*?<\/video>|<img\b[^>]*\bdata-media="(?:image|poster)"[^>]*>/g;
const sourcePattern = /\ssrc="([^"]+)"/;
const shareablePattern = /^https?:(?![^?#]*\.svg(?:[?#]|$))/i;

const toImage = (element: string): GuideMedia | undefined => {
	const url = decodeEntities(element.match(sourcePattern)?.[1] ?? '');
	return shareablePattern.test(url) ? { image: { url, wide: true } } : undefined;
};

const toClip = (element: string): GuideMedia | undefined => {
	const video = mp4Video(element);
	return video && shareablePattern.test(video.url) ? { video } : undefined;
};

const toMedia = (element: string): GuideMedia | undefined =>
	element.startsWith('<video') ? toClip(element) : toImage(element);

export const guideMedia = (html: string): GuideMedia =>
	(html.match(mediaPattern) ?? []).map(toMedia).find(Boolean) ?? {};
