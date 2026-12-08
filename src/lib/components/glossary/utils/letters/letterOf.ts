const OTHER_LETTER = '#';

export const letterOf = (term: string): string => {
	const first = term.trim().charAt(0);
	return /\p{L}/u.test(first) ? first.toLocaleUpperCase() : OTHER_LETTER;
};
