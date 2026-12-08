import { matchRuns } from './matchRuns';

const BOUNDARY = /[\s/-]/;
const ACRONYM_MIN = 2;
const ACRONYM_MAX = 4;
const ACRONYM_TEXT_MAX = 60;
const LOOSE_MIN = 3;

const initialsOf = (text: string): string =>
	text
		.split(BOUNDARY)
		.filter((word) => word !== '')
		.map((word) => word[0])
		.join('');

const acronymScore = (token: string, text: string): number | undefined =>
	token.length >= ACRONYM_MIN &&
	token.length <= ACRONYM_MAX &&
	text.length <= ACRONYM_TEXT_MAX &&
	initialsOf(text).includes(token)
		? 30
		: undefined;

export const scoreToken = (token: string, text: string): number | undefined => {
	if (text === token) return 100;
	if (text.startsWith(token)) return 80;
	if (text.split(BOUNDARY).some((word) => word.startsWith(token))) return 60;
	if (text.includes(token)) return 40;
	return acronymScore(token, text);
};

export const scoreTokenLoose = (token: string, text: string): number | undefined => {
	const runs = token.length >= LOOSE_MIN ? matchRuns(token, text) : undefined;
	return runs === undefined ? undefined : Math.max(1, 25 - 3 * (runs.length - 1));
};
