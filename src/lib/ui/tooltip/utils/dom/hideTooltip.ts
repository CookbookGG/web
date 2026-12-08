export const hideTooltip = (anchor: HTMLElement | null, tip: HTMLElement | null): void => {
	anchor?.removeAttribute('aria-describedby');
	anchor?.removeAttribute('data-tooltip-open');
	tip?.remove();
};
