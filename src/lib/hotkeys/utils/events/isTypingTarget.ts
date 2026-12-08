const nonTextInputTypes: readonly string[] = [
	'checkbox',
	'radio',
	'button',
	'submit',
	'reset',
	'range',
	'color',
	'file',
	'image'
];

export const isTypingTarget = (target: EventTarget | null): boolean =>
	target instanceof HTMLElement &&
	(target instanceof HTMLTextAreaElement ||
		target instanceof HTMLSelectElement ||
		target.isContentEditable ||
		(target instanceof HTMLInputElement && !nonTextInputTypes.includes(target.type)));
