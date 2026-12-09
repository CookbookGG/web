import { decodeEntities } from '$lib/server/switcher/utils/html/decodeEntities';

const figurePattern = /<figure\b[\s\S]*?<\/figure>/g;
const blockPattern =
	/<\/?(?:p|li|ul|ol|h[1-6]|blockquote|div|table|tr|th|td|pre|summary|details)\b[^>]*>|<br\s*\/?>/gi;

export const plainText = (html: string): string =>
	decodeEntities(
		html
			.replace(figurePattern, ' ')
			.replace(blockPattern, ' ')
			.replace(/<[^>]*>/g, '')
	)
		.replace(/\s+/g, ' ')
		.trim();
