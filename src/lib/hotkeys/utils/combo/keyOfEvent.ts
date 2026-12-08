const ignoredKeys: readonly string[] = [
	'shift',
	'control',
	'alt',
	'meta',
	'altgraph',
	'dead',
	'unidentified'
];

const isAsciiCharacter = (key: string): boolean => /^[\x21-\x7e]$/.test(key);

const keyOfCode = (code: string): string | undefined =>
	/^Key[A-Z]$/.test(code) || /^Digit[0-9]$/.test(code) ? code.slice(-1).toLowerCase() : undefined;

export const keyOfEvent = (event: KeyboardEvent): string | undefined => {
	const key = event.key.toLowerCase();
	if (ignoredKeys.includes(key)) return undefined;
	if (key === ' ') return 'space';
	if (key.length > 1) return key;
	return isAsciiCharacter(key) ? key : keyOfCode(event.code);
};
