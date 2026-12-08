import { extensionOf } from '../urls/extensionOf';
import { isHttpUrl } from '../urls/isHttpUrl';
import { parseYouTubeUrl } from '../youtube/parseYouTubeUrl';
import type { MediaRef } from './types';
import { videoMimeType } from './videoMimeType';

const IMAGE_EXTENSIONS = new Set(['gif', 'png', 'jpg', 'jpeg', 'webp', 'avif', 'svg']);

const classifyByExtension = (url: string, alt: string): MediaRef | null => {
	const extension = extensionOf(url);
	if (IMAGE_EXTENSIONS.has(extension)) return { kind: 'image', url, alt };
	const type = videoMimeType(extension);
	return type ? { kind: 'video', url, type } : null;
};

export const classifyMediaUrl = (url: string, alt = ''): MediaRef | null =>
	isHttpUrl(url) ? (parseYouTubeUrl(url) ?? classifyByExtension(url, alt)) : null;
