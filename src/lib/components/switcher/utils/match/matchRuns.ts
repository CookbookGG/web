export type Run = readonly [number, number];

const MIN_RUN = 2;

const chunkLengths = (token: string): number[] =>
	Array.from(
		{ length: Math.max(0, token.length - MIN_RUN + 1) },
		(_, index) => token.length - index
	);

const attempt = (token: string, text: string, from: number, length: number): Run[] | undefined => {
	const at = text.indexOf(token.slice(0, length), from);
	if (at === -1) return undefined;
	const rest = matchRuns(token.slice(length), text, at + length);
	return rest && [[at, at + length], ...rest];
};

export const matchRuns = (token: string, text: string, from = 0): Run[] | undefined =>
	token === ''
		? []
		: chunkLengths(token).reduce<Run[] | undefined>(
				(found, length) => found ?? attempt(token, text, from, length),
				undefined
			);
