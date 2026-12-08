const TITLE_MAX = 80;

export const firstLine = (text: string): string => {
	const line = text.split('\n')[0] ?? '';
	if (line.length <= TITLE_MAX) return line;
	const cut = line.slice(0, TITLE_MAX);
	const boundary = cut.lastIndexOf(' ');
	return `${boundary > 0 ? cut.slice(0, boundary) : cut}…`;
};
