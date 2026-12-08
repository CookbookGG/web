export const looksLikeDefaultHotkey = (event: KeyboardEvent): boolean =>
	!event.isComposing && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k';
