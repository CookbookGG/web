import type { ShareImage } from '$lib/server/head/utils/cookbookImage';
import { decodeEntities } from '$lib/server/switcher/utils/html/decodeEntities';

const imagePattern = /<img\b[^>]*?\ssrc="([^"]+)"/g;
const shareablePattern = /^https?:(?![^?#]*\.svg(?:[?#]|$))/i;

export const guideImage = (html: string): ShareImage | undefined => {
	const url = [...html.matchAll(imagePattern)]
		.map((match) => decodeEntities(match[1]))
		.find((source) => shareablePattern.test(source));
	return url === undefined ? undefined : { url, wide: true };
};
