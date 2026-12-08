import { focusFirst } from '../utils/dom/focusFirst';
import type { DrawerController } from '../types';

export const createDrawer = (): DrawerController => {
	let open = $state(false);
	let element: HTMLElement | undefined;

	const isOpen = (): boolean => element?.matches(':popover-open') ?? false;

	const mirror = (event: Event): void => {
		open = (event as ToggleEvent).newState === 'open';
	};

	const focusWhenShown = (event: Event): void => {
		if ((event as ToggleEvent).newState === 'open' && element) focusFirst(element);
	};

	const show = (): void => {
		if (!isOpen()) element?.showPopover?.();
	};

	const hide = (): void => {
		if (isOpen()) element?.hidePopover?.();
	};

	const register = (el: HTMLElement): (() => void) => {
		element = el;
		open = isOpen();
		el.addEventListener('beforetoggle', mirror);
		el.addEventListener('toggle', focusWhenShown);
		return () => {
			el.removeEventListener('beforetoggle', mirror);
			el.removeEventListener('toggle', focusWhenShown);
			element = undefined;
		};
	};

	return {
		get open() {
			return open;
		},
		show,
		hide,
		toggle: () => (isOpen() ? hide() : show()),
		register
	};
};
