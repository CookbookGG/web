import type { Attachment } from 'svelte/attachments';
import { isTouchPointer, needsSecondTap, supportsTooltipLinks } from '$lib/ui';
import type { TooltipLinksController } from '$lib/ui';
import { lazy } from '$lib/utils/functions/lazy';
import { describeTerm } from './utils/describe/describeTerm';

const SELECTOR = 'a.gl';
const TAP_HINT = 'Tap again to open the glossary';
const WATCHED = ['pointerover', 'pointerout', 'focusin', 'focusout', 'pointerdown', 'click'];
const STARTERS = new Set(['pointerover', 'focusin', 'pointerdown']);

const hasTermLinks = (html: string): boolean => html.includes('class="gl"');

const anchorOf = (event: Event): HTMLAnchorElement | null =>
	event.target instanceof Element ? event.target.closest<HTMLAnchorElement>(SELECTOR) : null;

const loadController = (root: HTMLElement): Promise<TooltipLinksController> =>
	import('$lib/ui/tooltip').then(({ attachTooltipLinks }) =>
		attachTooltipLinks(root, { selector: SELECTOR, describe: describeTerm, tapHint: TAP_HINT })
	);

const install: Attachment<HTMLElement> = (root) => {
	const controller = lazy(() => loadController(root));
	let touch = false;
	const forward = (event: Event): void => {
		const pending = STARTERS.has(event.type) ? controller.get() : controller.peek();
		void pending?.then((loaded) => loaded.handle(event));
	};
	const onEvent = (event: Event): void => {
		const anchor = anchorOf(event);
		if (anchor === null) return;
		if (event.type === 'pointerdown') touch = isTouchPointer(event);
		if (event.type === 'click' && needsSecondTap(touch, event as MouseEvent, anchor))
			event.preventDefault();
		forward(event);
	};
	WATCHED.forEach((type) => root.addEventListener(type, onEvent));
	return () => {
		WATCHED.forEach((type) => root.removeEventListener(type, onEvent));
		void controller.peek()?.then((loaded) => loaded.destroy());
	};
};

export const glossaryTooltips = (html: string): Attachment<HTMLElement> | undefined =>
	hasTermLinks(html) && supportsTooltipLinks() ? install : undefined;
