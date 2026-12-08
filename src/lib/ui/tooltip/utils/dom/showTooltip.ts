import { placeTooltip } from '../position/placeTooltip';

const GAP = 6;
const VIEWPORT_MARGIN = 16;

const firstRect = (anchor: HTMLElement): DOMRect =>
	anchor.getClientRects()[0] ?? anchor.getBoundingClientRect();

const place = (anchor: HTMLElement, tip: HTMLElement): void => {
	const { width, height } = tip.getBoundingClientRect();
	const placement = placeTooltip(
		firstRect(anchor),
		{ width, height },
		{ width: window.innerWidth, height: window.innerHeight, margin: VIEWPORT_MARGIN },
		GAP
	);
	tip.style.setProperty('--tooltip-top', `${placement.top}px`);
	tip.style.setProperty('--tooltip-left', `${placement.left}px`);
	tip.dataset.side = placement.side;
};

export const showTooltip = (anchor: HTMLElement, tip: HTMLElement): void => {
	document.body.append(tip);
	tip.showPopover();
	place(anchor, tip);
	anchor.setAttribute('aria-describedby', tip.id);
	anchor.setAttribute('data-tooltip-open', '');
};
