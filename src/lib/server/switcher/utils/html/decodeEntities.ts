const named: Readonly<Record<string, string>> = {
	lt: '<',
	gt: '>',
	quot: '"',
	apos: "'",
	nbsp: ' ',
	amp: '&'
};

const decodeOne = (match: string, body: string): string => {
	if (body.startsWith('#x')) return String.fromCodePoint(parseInt(body.slice(2), 16));
	if (body.startsWith('#')) return String.fromCodePoint(parseInt(body.slice(1), 10));
	return named[body] ?? match;
};

export const decodeEntities = (text: string): string =>
	text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, decodeOne);
