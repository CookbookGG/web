const fieldSelector = 'input, textarea, select, [contenteditable]';

export const isInteractiveField = (target: EventTarget | null): boolean =>
	target instanceof Element && target.closest(fieldSelector) !== null;
