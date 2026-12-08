const BOUNDARY = /[\s/-]/;

const subsequencePositions = (token: string, text: string): number[] | undefined =>
	[...token].reduce<number[] | undefined>((positions, character) => {
		if (!positions) return undefined;
		const found = text.indexOf(character, (positions[positions.length - 1] ?? -1) + 1);
		return found === -1 ? undefined : [...positions, found];
	}, []);

const consecutivePairs = (positions: readonly number[]): number =>
	positions.filter((position, index) => index > 0 && position === positions[index - 1] + 1).length;

const wordStarts = (positions: readonly number[], text: string): number =>
	positions.filter((position) => position === 0 || BOUNDARY.test(text[position - 1])).length;

const subsequenceScore = (token: string, text: string): number | undefined => {
	const positions = subsequencePositions(token, text);
	if (!positions) return undefined;
	const skipped = positions[positions.length - 1] - positions[0] + 1 - token.length;
	return Math.max(
		1,
		20 + 2 * consecutivePairs(positions) + 3 * wordStarts(positions, text) - 0.5 * skipped
	);
};

export const scoreToken = (token: string, text: string): number | undefined => {
	if (text === token) return 100;
	if (text.startsWith(token)) return 80;
	if (text.split(BOUNDARY).some((word) => word.startsWith(token))) return 60;
	if (text.includes(token)) return 40;
	return token.length >= 2 ? subsequenceScore(token, text) : undefined;
};
