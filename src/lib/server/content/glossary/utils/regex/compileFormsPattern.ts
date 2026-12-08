import { formPattern } from './formPattern';

const WORD_CHAR = '[\\p{L}\\p{N}_]';

const longestFirst = (a: string, b: string): number => b.length - a.length;

export const compileFormsPattern = (forms: readonly string[]): RegExp =>
	new RegExp(
		`(?<!${WORD_CHAR})(?:${[...forms].sort(longestFirst).map(formPattern).join('|')})(?!${WORD_CHAR})`,
		'giu'
	);
