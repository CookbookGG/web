import { isTypingTarget } from './isTypingTarget';

const hasModifier = (event: KeyboardEvent): boolean =>
	event.ctrlKey || event.metaKey || event.altKey;

const isSlash = (event: KeyboardEvent): boolean =>
	event.key === '/' && !hasModifier(event) && !isTypingTarget(event.target);

const isModK = (event: KeyboardEvent): boolean =>
	(event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k';

export const looksLikeDefaultHotkey = (event: KeyboardEvent): boolean =>
	!event.isComposing && (isSlash(event) || isModK(event));
