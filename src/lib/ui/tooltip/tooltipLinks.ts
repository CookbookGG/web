import type { TooltipLinksController, TooltipLinksOptions } from '../types';
import { bindDismissal } from './utils/dom/bindDismissal';
import { createTooltipElement } from './utils/dom/createTooltipElement';
import { hideTooltip } from './utils/dom/hideTooltip';
import { showTooltip } from './utils/dom/showTooltip';
import { uniqueTooltipId } from './utils/dom/uniqueTooltipId';
import { closestMatch } from './utils/input/closestMatch';
import { isHoverPointer, isTouchPointer, needsSecondTap } from './tapGate';
import { idleState, type TooltipState } from './tooltipState';

const DEFAULT_SHOW_DELAY = 300;
const DEFAULT_HIDE_DELAY = 150;

export const attachTooltipLinks = (
	root: HTMLElement,
	options: TooltipLinksOptions
): TooltipLinksController => {
	const showDelay = options.showDelay ?? DEFAULT_SHOW_DELAY;
	const hideDelay = options.hideDelay ?? DEFAULT_HIDE_DELAY;
	let state: TooltipState = idleState(false, 0);

	const anchorOf = (event: Event): HTMLAnchorElement | null =>
		closestMatch(event.target, options.selector, root);

	const clearTimer = (): void => {
		clearTimeout(state.timer);
		state = { ...state, timer: undefined };
	};

	const schedule = (action: () => void, delay: number): void => {
		clearTimer();
		state = { ...state, timer: setTimeout(action, delay) };
	};

	const close = (): void => {
		clearTimeout(state.timer);
		state.unbind();
		hideTooltip(state.anchor, state.tip);
		state = idleState(state.touch, state.ticket + 1);
	};

	const present = (anchor: HTMLAnchorElement, html: string, withHint: boolean): void => {
		const tip = createTooltipElement(
			uniqueTooltipId(),
			html,
			withHint ? options.tapHint : undefined
		);
		tip.addEventListener('pointerenter', clearTimer);
		tip.addEventListener('pointerleave', () => schedule(close, hideDelay));
		showTooltip(anchor, tip);
		state = { ...state, tip, unbind: bindDismissal({ tip, anchor, dismiss: close }) };
	};

	const open = async (anchor: HTMLAnchorElement, withHint: boolean): Promise<void> => {
		if (state.anchor === anchor) return;
		close();
		const ticket = state.ticket;
		state = { ...state, anchor };
		const html = await options.describe(anchor).catch(() => null);
		if (state.ticket === ticket && html !== null) present(anchor, html, withHint);
	};

	const onPointerOver = (event: Event): void => {
		const anchor = anchorOf(event);
		if (anchor === null || !isHoverPointer(event)) return;
		if (anchor === state.anchor) return clearTimer();
		if (state.tip !== null) void open(anchor, false);
		else schedule(() => void open(anchor, false), showDelay);
	};

	const onPointerOut = (event: Event): void => {
		const anchor = anchorOf(event);
		const next = (event as PointerEvent).relatedTarget;
		if (anchor === null || !isHoverPointer(event)) return;
		if (next instanceof Node && anchor.contains(next)) return;
		schedule(close, hideDelay);
	};

	const onFocusIn = (event: Event): void => {
		const anchor = anchorOf(event);
		if (anchor !== null && anchor.matches(':focus-visible')) void open(anchor, false);
	};

	const onFocusOut = (event: Event): void => {
		if (anchorOf(event) !== null) close();
	};

	const onPointerDown = (event: Event): void => {
		state = { ...state, touch: isTouchPointer(event) };
	};

	const onClick = (event: Event): void => {
		const anchor = anchorOf(event);
		if (anchor === null) return;
		if (!needsSecondTap(state.touch, event as MouseEvent, anchor)) return close();
		event.preventDefault();
		void open(anchor, true);
	};

	const handlers: Record<string, (event: Event) => void> = {
		pointerover: onPointerOver,
		pointerout: onPointerOut,
		focusin: onFocusIn,
		focusout: onFocusOut,
		pointerdown: onPointerDown,
		click: onClick
	};

	return {
		handle: (event) => handlers[event.type]?.(event),
		destroy: close
	};
};
