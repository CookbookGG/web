import { isTypingTarget } from '../events/isTypingTarget';

export const blurTypingField = (): boolean => {
	const active = document.activeElement;
	if (!(active instanceof HTMLElement) || !isTypingTarget(active)) return false;
	active.blur();
	return true;
};
