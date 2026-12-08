export type ScopeIntent = 'drill' | 'ascend';

export type ScopeState = { canAscend: boolean; canDrill: boolean };

const IME_KEY_CODE = 229;

const hasModifier = (event: KeyboardEvent): boolean =>
	event.metaKey || event.ctrlKey || event.altKey || event.shiftKey;

const isCollapsed = (input: HTMLInputElement): boolean =>
	input.selectionStart === input.selectionEnd;

const atEnd = (input: HTMLInputElement): boolean =>
	isCollapsed(input) && input.selectionStart === input.value.length;

const atStart = (input: HTMLInputElement): boolean =>
	isCollapsed(input) && input.selectionStart === 0;

export const scopeIntent = (
	event: KeyboardEvent,
	input: HTMLInputElement,
	state: ScopeState
): ScopeIntent | undefined => {
	if (event.isComposing || event.keyCode === IME_KEY_CODE || hasModifier(event)) return undefined;
	switch (event.key) {
		case 'ArrowRight':
			return state.canDrill && atEnd(input) ? 'drill' : undefined;
		case 'ArrowLeft':
			return state.canAscend && atStart(input) ? 'ascend' : undefined;
		case 'Backspace':
			return state.canAscend && input.value === '' ? 'ascend' : undefined;
		default:
			return undefined;
	}
};
