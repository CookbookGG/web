type Dismissal = {
	tip: HTMLElement;
	anchor: HTMLElement;
	dismiss: () => void;
};

const isInside = (target: EventTarget | null, ...elements: HTMLElement[]): boolean =>
	target instanceof Node && elements.some((element) => element.contains(target));

export const bindDismissal = ({ tip, anchor, dismiss }: Dismissal): (() => void) => {
	const onPointerDown = (event: Event): void => {
		if (!isInside(event.target, tip, anchor)) dismiss();
	};
	const onKeyDown = (event: KeyboardEvent): void => {
		if (event.key === 'Escape') dismiss();
	};
	document.addEventListener('pointerdown', onPointerDown);
	document.addEventListener('keydown', onKeyDown);
	document.addEventListener('scroll', dismiss, { capture: true, passive: true });
	window.addEventListener('resize', dismiss);
	return () => {
		document.removeEventListener('pointerdown', onPointerDown);
		document.removeEventListener('keydown', onKeyDown);
		document.removeEventListener('scroll', dismiss, { capture: true });
		window.removeEventListener('resize', dismiss);
	};
};
