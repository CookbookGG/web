const stripped = [
	/<pre\b[\s\S]*?<\/pre>/g,
	/<(script|style|video|figure)\b[\s\S]*?<\/\1>/g,
	/<[^>]*>/g,
	/&[a-z0-9#]+;/gi
];

const withoutMarkup = (html: string): string =>
	stripped.reduce((text, pattern) => text.replace(pattern, ' '), html);

export const htmlWordCount = (html: string): number =>
	withoutMarkup(html)
		.split(/\s+/)
		.filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
