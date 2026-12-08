export type KeyIntent = 'next' | 'prev' | 'open' | 'open-blank' | 'close';

const IME_KEY_CODE = 229;

const hasMod = (event: KeyboardEvent): boolean => event.metaKey || event.ctrlKey;

const tabIntent = (event: KeyboardEvent): KeyIntent | undefined =>
	hasMod(event) || event.altKey ? undefined : event.shiftKey ? 'prev' : 'next';

const enterIntent = (event: KeyboardEvent): KeyIntent => (hasMod(event) ? 'open-blank' : 'open');

const kIntent = (event: KeyboardEvent): KeyIntent | undefined =>
	hasMod(event) && !event.repeat ? 'close' : undefined;

export const keyIntent = (event: KeyboardEvent): KeyIntent | undefined => {
	if (event.isComposing || event.keyCode === IME_KEY_CODE) return undefined;
	switch (event.key) {
		case 'ArrowDown':
			return 'next';
		case 'ArrowUp':
			return 'prev';
		case 'Tab':
			return tabIntent(event);
		case 'Enter':
			return enterIntent(event);
		case 'k':
		case 'K':
			return kIntent(event);
		default:
			return undefined;
	}
};
