const GIF_LINE = /^\s*gif:\S/;
const GIF_PREFIX = /gif:/g;

const isGifLine = (line: string): boolean => GIF_LINE.test(line);

const surroundWithBlankLines = (line: string): string[] => (isGifLine(line) ? ['', line, ''] : [line]);

export const isolateGifLines = (md: string): string =>
	md.split('\n').flatMap(surroundWithBlankLines).join('\n');

export const parseGifDirective = (text: string): string[] | null => {
	const trimmed = text.trim();
	if (!trimmed.startsWith('gif:')) return null;
	const urls = trimmed
		.replace(GIF_PREFIX, '')
		.split(',')
		.map((url) => url.trim())
		.filter((url) => url.length > 0);
	return urls.length > 0 ? urls : null;
};
