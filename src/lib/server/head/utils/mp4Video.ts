import { extensionOf } from '$lib/server/content/markdown/utils/urls/extensionOf';
import { decodeEntities } from '$lib/server/switcher/utils/html/decodeEntities';

export type ShareVideo = { url: string; size?: { width: number; height: number } };

const sourcePattern = /<source\b[^>]*?\ssrc="([^"]+)"/g;

const RENDERER_HOST = 'media.cookbook.gg';
const RENDERER_PATH_DEPTH = 4;
const RENDERER_SIZE = { width: 960, height: 720 };

const isRendered = (url: string): boolean => {
	const { hostname, pathname } = new URL(url);
	return hostname === RENDERER_HOST && pathname.split('/').length - 1 === RENDERER_PATH_DEPTH;
};

const toVideo = (url: string): ShareVideo =>
	isRendered(url) ? { url, size: RENDERER_SIZE } : { url };

export const mp4Sources = (html: string): string[] =>
	[...html.matchAll(sourcePattern)]
		.map((match) => decodeEntities(match[1]))
		.filter((source) => extensionOf(source) === 'mp4');

export const mp4Video = (html: string): ShareVideo | undefined => {
	const [url] = mp4Sources(html);
	return url === undefined ? undefined : toVideo(url);
};
