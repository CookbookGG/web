export const RESERVED_COMBOS: readonly string[] = [
	...['t', 'w', 'n', 'q', 'r', 'l', 'f', 'p', 's', 'd', 'h', 'm', 'o', '0', '-', '=', 'tab'].map(
		(key) => `mod+${key}`
	),
	...['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((key) => `mod+${key}`),
	'mod+shift+t',
	'tab',
	'enter',
	'space',
	'mod+shift+n',
	'ctrl+tab',
	'alt+arrowleft',
	'alt+arrowright',
	...Array.from({ length: 12 }, (_, index) => `f${index + 1}`)
];
