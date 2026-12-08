const IME_KEY_CODE = 229;

const isInsideOpenDialog = (target: EventTarget | null): boolean =>
	target instanceof Element && target.closest('dialog[open]') !== null;

export const isIgnorableEvent = (event: KeyboardEvent): boolean =>
	event.isComposing || event.keyCode === IME_KEY_CODE || isInsideOpenDialog(event.target);

export const shouldSkipEvent = (event: KeyboardEvent): boolean =>
	event.defaultPrevented || isIgnorableEvent(event);
