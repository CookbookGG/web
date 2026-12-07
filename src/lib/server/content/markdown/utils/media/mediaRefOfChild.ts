import type { ElementContent } from 'hast';
import { autolinkHref, imageSource } from '../hast/childUrl';
import { isHttpUrl } from '../urls/isHttpUrl';
import { classifyMediaUrl } from './classifyMediaUrl';
import type { MediaRef } from './types';

const refOfImage = ({ src, alt }: { src: string; alt: string }): MediaRef | null =>
	isHttpUrl(src) ? (classifyMediaUrl(src, alt) ?? { kind: 'image', url: src, alt }) : null;

export const mediaRefOfChild = (node: ElementContent): MediaRef | null => {
	const image = imageSource(node);
	if (image) return refOfImage(image);
	const href = autolinkHref(node);
	return href === null ? null : classifyMediaUrl(href);
};
