import { decodeEntities } from './decodeEntities';

const imagePattern = /<img\b[^>]*?\ssrc="([^"]+)"/;

export const firstImageSrc = (html: string): string | undefined => {
	const source = html.match(imagePattern)?.[1];
	return source === undefined ? undefined : decodeEntities(source);
};
